import React from "react";

export const Logo = ({ small }) => (
  <span className={`adm-logo ${small ? "is-sm" : ""}`} aria-hidden="true">
    MA
  </span>
);

const Bone = ({ w, h = 12, r, className = "", style }) => (
  <span
    className={`adm-bone ${className}`}
    style={{ width: w, height: h, ...(r !== undefined && { borderRadius: r }), ...style }}
  />
);

const BoneField = ({ label, height = 38 }) => (
  <div className="adm-skel-field">
    <Bone w={label} h={10} />
    <Bone w="100%" h={height} r={8} className="is-soft" />
  </div>
);

/** Placeholder row widths for the three sidebar groups: Design, Content, Settings. */
const SIDE_ROWS = [
  [68, 96],
  [92, 44, 76, 38, 80, 58, 102, 56],
  [98, 84],
];

/** Thin moving line at the top edge while something is loading. */
const TopLine = () => <span className="adm-topline" aria-hidden="true" />;

/** Shown for a moment while the server checks if you are already logged in. */
export const OpeningScreen = () => (
  <div className="adm-login" role="status" aria-label="Opening admin panel">
    <TopLine />
  </div>
);

/**
 * Outline of the admin panel, shown after login until the portfolio data arrives.
 * With `onGone` it lies on top of the finished panel, fades out, then calls `onGone`.
 */
export const PanelSkeleton = ({ preview, onGone }) => (
  <div
    className={`adm-shell adm-skel ${preview ? "" : "no-preview"} ${onGone ? "is-leaving" : ""}`}
    role={onGone ? undefined : "status"}
    aria-label={onGone ? undefined : "Loading your portfolio"}
    aria-hidden={onGone ? true : undefined}
    onAnimationEnd={onGone}
  >
    <TopLine />
    <div className="adm-top" aria-hidden="true">
      <div className="adm-skel-row">
        <Logo small />
        <strong className="adm-brand adm-hide-sm">Portfolio Admin</strong>
      </div>
      <div className="adm-skel-row">
        <Bone w={96} className="adm-hide-sm" />
        <Bone w={74} className="adm-hide-sm" />
        <Bone w={92} h={34} r={8} />
        <Bone w={34} h={34} r={8} />
      </div>
    </div>
    <div className="adm-side" aria-hidden="true">
      {SIDE_ROWS.map((rows, g) => (
        <div key={g} className="adm-side-group">
          <Bone w={46} h={9} className="is-soft adm-skel-group" />
          {rows.map((w, i) => (
            <div key={i} className="adm-skel-link">
              <Bone w={17} h={17} r={5} />
              <Bone w={w} h={11} />
            </div>
          ))}
        </div>
      ))}
    </div>
    <div className="adm-main" aria-hidden="true">
      <div className="adm-skel-head">
        <Bone w={150} h={20} />
        <Bone w={230} h={11} className="is-soft" />
      </div>
      <div className="adm-card adm-skel-card">
        <Bone w={120} h={14} />
        <BoneField label={70} />
        <div className="adm-grid adm-grid-2">
          <BoneField label={90} />
          <BoneField label={64} />
        </div>
        <BoneField label={80} height={104} />
      </div>
      <div className="adm-card adm-skel-card">
        <Bone w={96} h={14} />
        <BoneField label={76} />
        <BoneField label={58} />
      </div>
    </div>
    {preview && (
      <div className="adm-preview adm-skel-preview" aria-hidden="true">
        <div className="adm-preview-bar">
          <Bone w={104} />
          <Bone w={190} h={28} r={9} className="is-soft" style={{ marginLeft: "auto" }} />
        </div>
        <div className="adm-skel-site">
          <Bone w="62%" h={26} r={99} className="is-soft adm-skel-nav" />
          <Bone w="16%" h={10} />
          <Bone w="58%" h={32} />
          <Bone w="44%" h={26} className="is-soft" />
          <Bone w="70%" h={10} className="is-soft adm-skel-gap" />
          <Bone w="66%" h={10} className="is-soft" />
          <Bone w="48%" h={10} className="is-soft" />
          <div className="adm-skel-row adm-skel-gap">
            <Bone w={92} h={32} r={8} />
            <Bone w={92} h={32} r={8} className="is-soft" />
          </div>
        </div>
      </div>
    )}
  </div>
);
