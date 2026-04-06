import './MapTools.css';

export default function MapTools({ map, landOnly, setLandOnly, showAll, setShowAll }) {
  return (
    <div className="map-tools">
      <div className="zoom-controls">
        <button className="tool-btn zoom-btn" onClick={() => map?.zoomIn()}>+</button>
        <button className="tool-btn zoom-btn" onClick={() => map?.zoomOut()}>−</button>
      </div>

      <div className="settings-controls">
        <div className="land-toggle-row">
          <button 
            className={`tool-btn land-toggle-btn ${landOnly ? 'active' : ''}`}
            onClick={() => setLandOnly(!landOnly)}
          >
            Land only: {landOnly ? 'ON' : 'OFF'}
          </button>

          <div className="warning-container">
            <div className="warning-icon">!</div>
            <div className="warning-tooltip">
              Enabling this feature significantly slows down the search, as it requires additional checks for each point.
            </div>
          </div>
        </div>

        <button 
          className={`tool-btn land-toggle-btn ${showAll ? 'active' : ''}`}
          onClick={() => setShowAll(!showAll)}
        >
          All markers: {showAll ? 'ON' : 'OFF'}
        </button>
      </div>
    </div>
  );
}
