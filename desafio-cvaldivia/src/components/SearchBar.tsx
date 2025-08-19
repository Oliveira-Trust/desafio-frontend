import Search from '../assets/search.svg';

const SearchBar = () => {

  function handleSearch() {
    console.log('Hello World!');
  }

  return (
    <div className="searchbar custom-shadow">
      <label htmlFor="nome" className="visually-hidden">Nome</label>
      <input type="text" name="nome" id="nome" placeholder="Nome" className="input" />

      <label htmlFor="sobrenome" className="visually-hidden">Sobrenome</label>
      <input type="text" name="sobrenome" id="sobrenome" placeholder="Sobrenome" className="input" />

      <label htmlFor="email" className="visually-hidden">E-mail</label>
      <input type="text" name="email" id="email" placeholder="E-mail" className="input" />

      <button className="btn-search" onClick={handleSearch}><img src={Search} alt="lupa de busca"/>Buscar</button>
    </div>
  )
}

export default SearchBar;