import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <h1 className="text-xl sm:text-2xl font-bold">
            Тестовое задание
          </h1>
          <ul className="flex gap-4 sm:gap-6">
            <li>
              <Link
                to="/tables"
                className={`px-3 py-2 rounded-md transition-colors ${
                  isActive('/tables')
                    ? 'bg-blue-700 font-semibold'
                    : 'hover:bg-blue-500'
                }`}
              >
                Таблицы
              </Link>
            </li>
            <li>
              <Link
                to="/charts"
                className={`px-3 py-2 rounded-md transition-colors ${
                  isActive('/charts')
                    ? 'bg-blue-700 font-semibold'
                    : 'hover:bg-blue-500'
                }`}
              >
                Графики
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;

