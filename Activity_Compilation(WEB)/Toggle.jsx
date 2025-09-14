import { useState } from 'react'

function Toggle() {
  const [visiible, setVisible] = useState(true);
  return{
    <div>
      <h2>Simple Toggle</h2>
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Hide" : "Show"}
      </button>
      {visible && <p> This is a simlple Toggle paragraph.</p>}
    </div>
  );
}
export default Toggle;