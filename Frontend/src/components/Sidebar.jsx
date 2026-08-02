function Sidebar({ language, onchangeLanguage, users }){
    return (
    <div className="sidebar">
      <div className="sidebar-section">
        <label className="sidebar-label">Language</label>
        <select className="language-select" value={language} onChange={(e) => onLanguageChange(e.target.value)}>
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="cpp">C++</option>
        </select>
      </div>

      <div className="sidebar-section">
        <label className="sidebar-label">Users in room</label>
        <ul className="user-list">
          {users.map((user, index) => (
            <li key={index} className="user-item">
              <span className="status-dot"></span>
              {user}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Sidebar;