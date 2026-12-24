import React, { createContext, useContext, useId, useRef, useState } from "react";
import {
  FiArrowDown,
  FiArrowUp,
  FiChevronDown,
  FiEye,
  FiEyeOff,
  FiPlus,
  FiTrash2,
  FiX,
} from "react-icons/fi";
import { getIn, moveItem } from "./utils";
import { prepareUpload } from "./files";

/** Admin state shared with every panel: the draft and how to change it. */
export const AdminContext = createContext(null);
export const useAdmin = () => useContext(AdminContext);

/** Value + setter for one path in the draft, e.g. useField(["profile", "name"]). */
export function useField(path) {
  const { draft, update } = useAdmin();
  return [getIn(draft, path), (value) => update(path, value)];
}

export const Card = ({ title, description, actions, children }) => (
  <section className="adm-card">
    {(title || actions) && (
      <header className="adm-card-head">
        <div>
          {title && <h3>{title}</h3>}
          {description && <p className="adm-hint">{description}</p>}
        </div>
        {actions}
      </header>
    )}
    <div className="adm-card-body">{children}</div>
  </section>
);

export const Field = ({ label, hint, children, id }) => (
  <div className="adm-field">
    {label && (
      <label htmlFor={id} className="adm-label">
        {label}
      </label>
    )}
    {children}
    {hint && <p className="adm-hint">{hint}</p>}
  </div>
);

export const Grid = ({ cols = 2, children }) => <div className={`adm-grid adm-grid-${cols}`}>{children}</div>;

export const Text = ({ path, label, hint, placeholder, type = "text", multiline, rows = 4 }) => {
  const id = useId();
  const [value, setValue] = useField(path);
  const props = {
    id,
    value: value ?? "",
    placeholder,
    className: "adm-input",
    onChange: (e) =>
      setValue(type === "number" ? (e.target.value === "" ? "" : Number(e.target.value)) : e.target.value),
  };
  return (
    <Field label={label} hint={hint} id={id}>
      {multiline ? <textarea rows={rows} {...props} /> : <input type={type} {...props} />}
    </Field>
  );
};

export const Toggle = ({ checked, onChange, label, hint }) => {
  const id = useId();
  return (
    <div className="adm-toggle-row">
      <div>
        <label htmlFor={id} className="adm-label !mb-0">
          {label}
        </label>
        {hint && <p className="adm-hint">{hint}</p>}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`adm-switch ${checked ? "is-on" : ""}`}
      >
        <span />
      </button>
    </div>
  );
};

export const Select = ({ label, hint, value, onChange, options }) => {
  const id = useId();
  return (
    <Field label={label} hint={hint} id={id}>
      <select id={id} className="adm-input" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o.value ?? o} value={o.value ?? o}>
            {o.label ?? o}
          </option>
        ))}
      </select>
    </Field>
  );
};

/** Comma / Enter separated tags. */
export const TagsInput = ({ path, label, hint, placeholder = "Type and press Enter" }) => {
  const id = useId();
  const [tags = [], setTags] = useField(path);
  const [text, setText] = useState("");
  const add = () => {
    const parts = text
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .filter((t) => !tags.includes(t));
    if (parts.length) setTags([...tags, ...parts]);
    setText("");
  };
  return (
    <Field label={label} hint={hint} id={id}>
      <div className="adm-tags">
        {tags.map((t) => (
          <span key={t} className="adm-tag">
            {t}
            <button
              type="button"
              aria-label={`Remove ${t}`}
              onClick={() => setTags(tags.filter((x) => x !== t))}
            >
              <FiX aria-hidden="true" />
            </button>
          </span>
        ))}
        <input
          id={id}
          value={text}
          placeholder={placeholder}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              add();
            } else if (e.key === "Backspace" && !text && tags.length) {
              setTags(tags.slice(0, -1));
            }
          }}
          onBlur={add}
        />
      </div>
    </Field>
  );
};

/** Upload (resized to WebP) or paste a URL. */
export const ImageInput = ({
  path,
  label,
  hint,
  maxSize = 1600,
  name,
  accept = "image/*",
  round = false,
  pdf = false,
}) => {
  const id = useId();
  const { addUpload, resolveAsset, notify } = useAdmin();
  const [value, setValue] = useField(path);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef(null);

  const onFile = async (file) => {
    if (!file) return;
    setBusy(true);
    try {
      const upload = await prepareUpload(file, { maxSize, name });
      addUpload(upload);
      setValue(upload.path);
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const isPdf = pdf || /\.pdf($|\?)/i.test(value || "");
  return (
    <Field label={label} hint={hint} id={id}>
      <div
        className="adm-image"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          onFile(e.dataTransfer.files?.[0]);
        }}
      >
        <div className={`adm-image-thumb ${round ? "is-round" : ""}`}>
          {value && !isPdf ? (
            <img src={resolveAsset(value)} alt="" />
          ) : (
            <span>{isPdf && value ? "PDF" : "No image"}</span>
          )}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="adm-btn adm-btn-soft"
              onClick={() => inputRef.current?.click()}
              disabled={busy}
            >
              {busy ? "Processing..." : value ? "Change" : "Upload"}
            </button>
            {value && (
              <button type="button" className="adm-btn adm-btn-ghost" onClick={() => setValue("")}>
                Remove
              </button>
            )}
          </div>
          <input
            id={id}
            className="adm-input adm-input-sm"
            value={value || ""}
            placeholder="...or paste an image link"
            onChange={(e) => setValue(e.target.value)}
          />
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            hidden
            onChange={(e) => onFile(e.target.files?.[0])}
          />
        </div>
      </div>
    </Field>
  );
};

/**
 * Editable list of objects: add, delete, reorder, collapse.
 * renderItem(itemPath, item, index) returns the fields for one item.
 */
export const ListEditor = ({
  path,
  title,
  description,
  itemLabel,
  newItem,
  renderItem,
  addLabel = "Add",
  compact,
}) => {
  const [items = [], setItems] = useField(path);
  const [open, setOpen] = useState(() => (items.length <= 1 ? 0 : -1));
  const { confirm } = useAdmin();

  const add = () => {
    setItems([...items, newItem()]);
    setOpen(items.length);
  };
  const remove = async (i) => {
    if (await confirm(`Delete "${itemLabel(items[i]) || "this item"}"?`)) {
      setItems(items.filter((_, j) => j !== i));
      setOpen(-1);
    }
  };
  const move = (i, dir) => {
    setItems(moveItem(items, i, i + dir));
    if (open === i) setOpen(i + dir);
  };

  return (
    <Card
      title={title}
      description={description}
      actions={
        <button type="button" className="adm-btn adm-btn-ghost" onClick={add}>
          <FiPlus aria-hidden="true" /> {addLabel}
        </button>
      }
    >
      {items.length === 0 && <p className="adm-empty">Nothing here yet. Click “{addLabel}”.</p>}
      <ol className="adm-list">
        {items.map((item, i) => (
          <li key={item.id || i} className={`adm-list-item ${open === i ? "is-open" : ""}`}>
            <div className="adm-list-head">
              <button
                type="button"
                className="adm-list-title"
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
              >
                <span className="adm-list-num">{i + 1}</span>
                <span className="truncate">{itemLabel(item) || <em>Untitled</em>}</span>
                <FiChevronDown className="adm-chevron" aria-hidden="true" />
              </button>
              <div className="adm-list-actions">
                <button
                  type="button"
                  title="Move up"
                  aria-label="Move up"
                  onClick={() => move(i, -1)}
                  disabled={i === 0}
                >
                  <FiArrowUp aria-hidden="true" />
                </button>
                <button
                  type="button"
                  title="Move down"
                  aria-label="Move down"
                  onClick={() => move(i, 1)}
                  disabled={i === items.length - 1}
                >
                  <FiArrowDown aria-hidden="true" />
                </button>
                <button
                  type="button"
                  title="Delete"
                  aria-label="Delete"
                  className="is-danger"
                  onClick={() => remove(i)}
                >
                  <FiTrash2 aria-hidden="true" />
                </button>
              </div>
            </div>
            {(open === i || compact) && (
              <div className="adm-list-body">{renderItem([...path, i], item, i)}</div>
            )}
          </li>
        ))}
      </ol>
    </Card>
  );
};

/** Eye button that shows / hides a secret value. */
export const EyeButton = ({ shown, onToggle, label = "value" }) => {
  const Icon = shown ? FiEyeOff : FiEye;
  return (
    <button
      type="button"
      className="adm-peek"
      onClick={onToggle}
      title={shown ? `Hide ${label}` : `Show ${label}`}
      aria-label={shown ? `Hide ${label}` : `Show ${label}`}
      aria-pressed={shown}
    >
      <Icon aria-hidden="true" />
    </button>
  );
};

/** Text input that is hidden (dots) until the eye is pressed. */
export const SecretInput = ({ label = "value", className = "", ...props }) => {
  const [shown, setShown] = useState(false);
  return (
    <div className="relative w-full">
      <input
        {...props}
        type={shown ? "text" : "password"}
        className={`adm-input pr-11 ${className}`}
        spellCheck={false}
      />
      <EyeButton shown={shown} onToggle={() => setShown((v) => !v)} label={label} />
    </div>
  );
};
