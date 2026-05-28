// A small utility for styling icons consistently
const IconWrapper = ({ color, accent, children }) => {
  return (
    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${accent}`}>
      <div className={color}>{children}</div>
    </div>
  );
};

export default IconWrapper;