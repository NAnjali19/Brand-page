const Navigation = () => {
  return (
    <nav>
      <div className="logo"></div>
      <img src="https://logos-world.net/wp-content/uploads/2020/04/Nike-Logo-1971-present.jpg" height={50} alt="logo" />
      <ul>
        <li href="#">Menu</li>
        <li href="#">Location</li>
        <li href="#"> About</li>
        <li href="#">Contact</li>
      </ul>
      <button>
        Login
      </button>
    </nav>
  );

}
export default Navigation;