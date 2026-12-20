export default function AppBar({ children }) {
  return (
    <div className="bar">
      <div className="logo">
        <span>Perfect</span>
        <b>38</b>
      </div>
      <div>{children}</div>
    </div>
  );
}
