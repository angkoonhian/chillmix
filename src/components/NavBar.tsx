import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { to: '/', label: 'Mix', emoji: '🎛️' },
  { to: '/scenes', label: 'Scenes', emoji: '🌅' },
  { to: '/timer', label: 'Timer', emoji: '⏱️' },
  { to: '/settings', label: 'Settings', emoji: '⚙️' },
];

export function NavBar() {
  return (
    <nav className="nav-bar">
      {NAV_ITEMS.map((item) => (
        <NavLink key={item.to} to={item.to} end className="nav-item">
          {({ isActive }) => (
            <motion.div
              className={`nav-item__inner ${isActive ? 'nav-item__inner--active' : ''}`}
              whileTap={{ scale: 0.9 }}
            >
              <span className="nav-item__emoji">{item.emoji}</span>
              <span className="nav-item__label">{item.label}</span>
              {isActive && (
                <motion.div
                  className="nav-item__dot"
                  layoutId="nav-dot"
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.div>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
