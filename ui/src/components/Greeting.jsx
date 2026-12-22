import { greeting } from '../lib/model'

export default function Greeting({ username, hour }) {
  return <h2>{greeting(hour)}{username && `, ${username}`}.</h2>
}
