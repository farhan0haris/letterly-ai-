import React from 'react';

// Decorative CSS 3D objects: no canvas, network assets, or runtime graphics dependency.
export default function FolioArtifact({ variant = 'pages', className = '' }) {
  return <div aria-hidden="true" className={'folio-object folio-object--' + variant + ' ' + className}>
    <div className="folio-object-stage">
      <div className="folio-object-shadow"/>
      <div className="object-layer object-layer-back"><i/><i/><i/></div>
      <div className="object-layer object-layer-mid"><i/><i/><i/></div>
      <div className="object-layer object-layer-front"><span className="object-corner">L /</span><b>{variant === 'archive' ? 'A' : variant === 'tracker' ? '↗' : variant === 'settings' ? '✳' : variant === 'legal' ? '§' : 'L'}</b><i/><i/><i/><span className="object-serial">LETTERLY / FOLIO</span></div>
    </div>
  </div>;
}
