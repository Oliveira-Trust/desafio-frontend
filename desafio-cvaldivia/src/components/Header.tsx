import Button from "./Button/Button"

const Header = () => {

  function openModal() {
    // opens the modal
  }

  return (
    <div className="header">
      <h2 className="H2Bold">BTC Carteiras</h2>
      <Button size='base' background="azul" color="white" text="Adicionar Carteira" border={false} onClick={openModal} />
    </div>
  )
}

export default Header;