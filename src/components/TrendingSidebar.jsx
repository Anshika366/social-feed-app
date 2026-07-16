import { TrendingUp, Award, Zap } from "lucide-react";

export default function TrendingSidebar() {
  return (
    <div className="sidebar-card">
      <h3 className="sidebar-title">
        <TrendingUp size={20} color="#2563eb" /> Trending Topics
      </h3>
      <ul className="sidebar-list">
        <li className="sidebar-item">
          <Zap size={16} color="#d97706" />
          <div>
            <p className="sidebar-item-title">#React19</p>
            <p className="sidebar-item-sub">45.2k posts</p>
          </div>
        </li>
        <li className="sidebar-item">
          <Award size={16} color="#7c3aed" />
          <div>
            <p className="sidebar-item-title">#ViteSpeed</p>
            <p className="sidebar-item-sub">12.8k posts</p>
          </div>
        </li>
      </ul>
    </div>
  );
}
