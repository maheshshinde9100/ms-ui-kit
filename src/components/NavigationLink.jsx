import { Link, useInRouterContext } from 'react-router-dom';

export default function NavigationLink({ to, ...props }) {
  return useInRouterContext()
    ? <Link to={to} {...props} />
    : <a href={to} {...props} />;
}
