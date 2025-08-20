// withRouterParams.js
import { useParams } from 'react-router-dom'

export function withRouterParams(Component) {
  return function Wrapper(props) {
    const params = useParams()
    return <Component {...props} params={params} />
  }
}
