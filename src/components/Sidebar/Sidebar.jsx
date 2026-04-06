import './Sidebar.css';

export default function Sidebar({ history, onGenerate, onClear, onItemClick, onDeleteItem, isGenerating }) {
  return (
    <div className="sidebar">
      <div className="sidebar-btn-container">
        <button 
          onClick={onGenerate} 
          className="sidebar-btn"
          disabled={isGenerating}
        >
          {isGenerating ? <div className="loader"></div> : 'Random Point'}
        </button>
      </div>
      
      <div className="sidebar-list-container">
        <div className="sidebar-list">
          {history.map((item) => (
            <div key={item.id} className="sidebar-item-wrapper">
              <button 
                className="sidebar-list-item" 
                onClick={() => onItemClick(item.coords)}
              >
                {item.name}
                <span>{item.coords[0]}, {item.coords[1]}</span>
              </button>
              <button 
                className="delete-item-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteItem(item.id);
                }}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="sidebar-btn-container">
        <button onClick={onClear} className="sidebar-btn-clear">
          Clear
        </button>
      </div>
    </div>
  );
}
