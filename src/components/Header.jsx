import { useSelector } from "react-redux"

const Header = () => {
  const user = useSelector((store) => store.user);
  return (
    <div className="header">
        <div className="header__logo">
            <img src="https://occ.a.nflxso.net/dnmt/api/v6/iL4oJVDYZ8KLSrJ6eG2OwtghbfQ/AAAAAS6l27Vlg_wxQ-yA9fRU5ACyEbvDusVWAvGSsm1FIsZ-I7pe9LWOTyLiZsiZnErgGXdsu47uK6pD6hEUP-KSSnGkP3XCE3mwQ21wKhpQXOyTYkX44jQUUpRDmdM8GLl8KfffPfJUTXk.svg" alt="logo" />
        </div>
        {!user && <div className="header__bg-image">
            <img src="https://assets.nflxext.com/ffe/siteui/vlv3/8bb27017-c41b-40e2-b47d-263711819ff2/web/IN-en-20261207-TRIFECTA-perspective_ff5598ee-7dd4-458a-8775-5ac7ea6a1121_large.jpg" alt="bg-image" />
        </div>}
    </div>
  )
}

export default Header