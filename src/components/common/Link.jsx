import { Link as RouterLink, NavLink as RouterNavLink } from 'react-router-dom'

/*
 * Router links with View Transitions on by default: the browser cross-fades a
 * snapshot of the old page into the new one, so there is never a blank frame
 * between routes. Browsers without support simply navigate instantly.
 */
export function Link(props) {
  return <RouterLink viewTransition {...props} />
}

export function NavLink(props) {
  return <RouterNavLink viewTransition {...props} />
}
