import { useEffect, useState } from "react";
import "./App.css";

// ======================================================
// IMAGENS DOS ESTADOS
// ======================================================

const imagensPorEstado = {
  SP: "https://www.al.sp.gov.br/arquivos/documentacao/simbolos-do-estado-de-sao-paulo/_img/itemBandeira.png",

  RJ: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Bandeira_do_estado_do_Rio_de_Janeiro.svg/330px-Bandeira_do_estado_do_Rio_de_Janeiro.svg.png",

  MG: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Bandeira_de_Minas_Gerais.svg",

  BA: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Bandeira_da_Bahia.svg/1280px-Bandeira_da_Bahia.svg.png",

  PR: "https://upload.wikimedia.org/wikipedia/commons/9/93/Bandeira_do_Paran%C3%A1.svg",

  PE: "https://upload.wikimedia.org/wikipedia/commons/5/59/Bandeira_de_Pernambuco.svg",

  DF: "https://upload.wikimedia.org/wikipedia/commons/3/3c/Bandeira_do_Distrito_Federal_%28Brasil%29.svg",

  RS: "https://www.estado.rs.gov.br/upload/recortes/201707/20075647_1210628_GDO.jpg",

  SC: "https://upload.wikimedia.org/wikipedia/commons/1/1a/Bandeira_de_Santa_Catarina.svg",

  ES: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Bandeira_do_Esp%C3%ADrito_Santo.svg/250px-Bandeira_do_Esp%C3%ADrito_Santo.svg.png",

  GO: "https://upload.wikimedia.org/wikipedia/commons/b/be/Flag_of_Goi%C3%A1s.svg",

  MT: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Bandeira_de_Mato_Grosso.svg/250px-Bandeira_de_Mato_Grosso.svg.png",

  MS: "https://upload.wikimedia.org/wikipedia/commons/6/64/Bandeira_de_Mato_Grosso_do_Sul.svg",

  CE: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Bandeira_do_Cear%C3%A1.svg",

  PA: "https://upload.wikimedia.org/wikipedia/commons/0/02/Bandeira_do_Par%C3%A1.svg",

  AM: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Bandeira_do_Amazonas.svg/3840px-Bandeira_do_Amazonas.svg.png",

  MA: "https://upload.wikimedia.org/wikipedia/commons/4/45/Bandeira_do_Maranh%C3%A3o.svg",

  PI: "https://upload.wikimedia.org/wikipedia/commons/3/33/Bandeira_do_Piau%C3%AD.svg",

  RN: "https://upload.wikimedia.org/wikipedia/commons/3/30/Bandeira_do_Rio_Grande_do_Norte.svg",

  PB: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Bandeira_da_Para%C3%ADba.svg/3840px-Bandeira_da_Para%C3%ADba.svg.png",

  AL: "https://upload.wikimedia.org/wikipedia/commons/8/88/Bandeira_de_Alagoas.svg",

  SE: "https://upload.wikimedia.org/wikipedia/commons/b/be/Bandeira_de_Sergipe.svg",

  RO: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Bandeira_de_Rond%C3%B4nia.svg",

  AC: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Bandeira_do_Acre.svg/250px-Bandeira_do_Acre.svg.png",

  AP: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Bandeira_do_Amap%C3%A1.svg",

  RR: "https://upload.wikimedia.org/wikipedia/commons/9/98/Bandeira_de_Roraima.svg",

  TO: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYj-hejEu7Ce209WA5PfIgrtqaMsrFvYjWRBuI0Jd9rg&s=10",
};

// ======================================================
// 8 CEPs INICIAIS
// ======================================================

const cepsIniciais = [
  "01001000", // São Paulo
  "20040002", // Rio de Janeiro
  "30130003", // Minas Gerais
  "40010000", // Bahia
  "80010000", // Paraná
  "50010000", // Pernambuco
  "70040000", // Distrito Federal
  "90010000", // Rio Grande do Sul
];

function App() {

  // ======================================================
  // ESTADOS DA APLICAÇÃO
  // ======================================================

  const [dados, setDados] = useState([]);

  const [cep, setCep] = useState("");

  // Busca dentro dos dados já carregados
  const [filtro, setFiltro] = useState("");

  // Limite de cards exibidos
  const [limite, setLimite] = useState(8);

  // Estado de carregamento
  const [carregando, setCarregando] = useState(false);

  // Estado de erro
  const [erro, setErro] = useState("");

  // ======================================================
  // USEEFFECT
  // Carrega os 8 CEPs quando a página abre
  // ======================================================

  useEffect(() => {
    carregarCepsIniciais();
  }, []);

  // ======================================================
  // BUSCAR CEP NA API VIA CEP
  // ======================================================

  async function buscarCep(cepConsultado) {

    // Remove tudo que não for número
    const cepLimpo = String(cepConsultado)
      .replace(/\D/g, "")
      .slice(0, 8);

    // Verifica se possui 8 números
    if (cepLimpo.length !== 8) {
      throw new Error("CEP inválido.");
    }

    // Endpoint da API ViaCEP
    const resposta = await fetch(
      `https://viacep.com.br/ws/${cepLimpo}/json/`
    );

    // Verifica se a requisição funcionou
    if (!resposta.ok) {
      throw new Error("Erro ao consultar a API.");
    }

    // Converte a resposta para JSON
    const resultado = await resposta.json();

    // Verifica se o CEP existe
    if (resultado.erro) {
      throw new Error("CEP não encontrado.");
    }

    return resultado;
  }

  // ======================================================
  // CARREGAR OS 8 CEPs INICIAIS
  // ======================================================

  async function carregarCepsIniciais() {

    setCarregando(true);

    setErro("");

    try {

      const resultados = await Promise.all(
        cepsIniciais.map((cepInicial) =>
          buscarCep(cepInicial)
        )
      );

      setDados(resultados);

    } catch (error) {

      setErro(
        "Não foi possível carregar os endereços. Verifique sua conexão e tente novamente."
      );

    } finally {

      setCarregando(false);

    }
  }

  // ======================================================
  // BUSCAR UM NOVO CEP
  // ======================================================

  async function handleBuscar(event) {

    event.preventDefault();

    // Remove caracteres
    const cepLimpo = String(cep)
      .replace(/\D/g, "")
      .slice(0, 8);

    // Verifica o CEP
    if (cepLimpo.length !== 8) {

      setErro(
        "Digite um CEP válido com 8 números."
      );

      return;
    }

    setCarregando(true);

    setErro("");

    try {

      const resultado = await buscarCep(cepLimpo);

      setDados((dadosAtuais) => {

        // Verifica se já existe
        const existe = dadosAtuais.some(
          (item) =>
            item.cep === resultado.cep
        );

        // Não duplica
        if (existe) {
          return dadosAtuais;
        }

        // Adiciona no início
        // Mantém no máximo 8 cards
        return [
          resultado,
          ...dadosAtuais
        ].slice(0, 8);

      });

      // Limpa o campo
      setCep("");

    } catch (error) {

      setErro(
        "CEP não encontrado. Verifique os números digitados e tente novamente."
      );

    } finally {

      setCarregando(false);

    }
  }

  // ======================================================
  // FORMATAR CEP
  // ======================================================

  function formatarCep(valor) {

    const numeros = String(valor)
      .replace(/\D/g, "")
      .slice(0, 8);

    if (numeros.length <= 5) {
      return numeros;
    }

    return `${numeros.slice(0, 5)}-${numeros.slice(5)}`;
  }

  // ======================================================
  // BUSCA NOS DADOS JÁ CARREGADOS
  // ======================================================

  const dadosFiltrados = dados.filter(
    (endereco) => {

      const texto = filtro.toLowerCase();

      return (

        endereco.cep
          ?.toLowerCase()
          .includes(texto) ||

        endereco.logradouro
          ?.toLowerCase()
          .includes(texto) ||

        endereco.bairro
          ?.toLowerCase()
          .includes(texto) ||

        endereco.localidade
          ?.toLowerCase()
          .includes(texto) ||

        endereco.uf
          ?.toLowerCase()
          .includes(texto) ||

        endereco.estado
          ?.toLowerCase()
          .includes(texto)

      );

    }
  );

  // ======================================================
  // APLICA O LIMITE DE CARDS
  // ======================================================

  const dadosExibidos =
    dadosFiltrados.slice(0, limite);

  // ======================================================
  // INTERFACE
  // ======================================================

  return (

    <div className="app">

      {/* ==================================================
          HEADER
      ================================================== */}

      <header className="header">

        <div className="header-container">

          <div className="logo">

            <div className="logo-icon">
              ⌖
            </div>

            <div>

              <h1>
                Beto BuscaCEP
              </h1>

              <span>
                Consulta de endereços
              </span>

            </div>

          </div>

          <div className="api-status">

            <span className="status-dot"></span>

            API ViaCEP

          </div>

        </div>

      </header>

      {/* ==================================================
          CONTEÚDO PRINCIPAL
      ================================================== */}

      <main>

        {/* ==================================================
            HERO
        ================================================== */}

        <section className="hero">

          <div className="hero-content">

            <span className="tag">
              CONSULTA RÁPIDA
            </span>

            <h2>

              Encontre um endereço

              <br />

              <strong>
                pelo CEP.
              </strong>

            </h2>

            <p>

              Digite um CEP para consultar automaticamente
              o endereço, bairro, cidade e estado através
              da API ViaCEP.

            </p>

            {/* ==================================================
                BUSCA CEP NA API
            ================================================== */}

            <form
              className="search-form"
              onSubmit={handleBuscar}
            >

              <div className="input-wrapper">

                <span className="search-icon">
                  ⌕
                </span>

                <input

                  type="text"

                  inputMode="numeric"

                  autoComplete="postal-code"

                  placeholder="Digite o CEP. Ex: 01001-000"

                  value={cep}

                  onChange={(event) => {

                    setCep(
                      formatarCep(
                        event.target.value
                      )
                    );

                    setErro("");

                  }}

                  maxLength={9}

                />

              </div>

              <button
                type="submit"
                disabled={carregando}
              >

                {carregando
                  ? "Consultando..."
                  : "Buscar CEP"}

              </button>

            </form>

            {/* ==================================================
                ERRO
            ================================================== */}

            {erro && (

              <div className="error-message">

                <span>
                  !
                </span>

                {erro}

              </div>

            )}

          </div>

          {/* ==================================================
              ILUSTRAÇÃO
          ================================================== */}

          <div className="hero-decoration">

            <div className="map-card">

              <div className="map-grid"></div>

              <div className="location-pin">
                ⌖
              </div>

              <div className="map-circle circle-one"></div>

              <div className="map-circle circle-two"></div>

            </div>

          </div>

        </section>

        {/* ==================================================
            RESULTADOS
        ================================================== */}

        <section className="results-section">

          <div className="section-header">

            <div>

              <span className="section-label">
                RESULTADOS
              </span>

              <h3>
                Endereços consultados
              </h3>

            </div>

            <span className="result-count">

              {dadosExibidos.length}

              {" "}

              {dadosExibidos.length === 1
                ? "resultado"
                : "resultados"}

            </span>

          </div>

          {/* ==================================================
              CONTROLES DE FILTRO E LIMITE
          ================================================== */}

          <div className="filter-controls">

            {/* BUSCA NOS DADOS CARREGADOS */}

            <div className="filter-search">

              <input

                type="text"

                placeholder="Buscar nos endereços carregados..."

                value={filtro}

                onChange={(event) =>
                  setFiltro(
                    event.target.value
                  )
                }

              />

            </div>

            {/* LIMITE DE CARDS */}

            <div className="limit-control">

              <label htmlFor="limite">
                Exibir:
              </label>

              <select

                id="limite"

                value={limite}

                onChange={(event) =>
                  setLimite(
                    Number(
                      event.target.value
                    )
                  )
                }

              >

                <option value={4}>
                  4
                </option>

                <option value={6}>
                  6
                </option>

                <option value={8}>
                  8
                </option>

              </select>

              <span>
                cards
              </span>

            </div>

          </div>

          {/* ==================================================
              LOADING
          ================================================== */}

          {carregando &&
          dados.length === 0 ? (

            <div className="loading">

              <div className="spinner"></div>

              <p>
                Carregando endereços...
              </p>

            </div>

          ) : (

            <div className="cards-grid">

              {dadosExibidos.map(
                (endereco, index) => {

                  // ==================================================
                  // IMAGEM BASEADA NA UF
                  // ==================================================

                  const imagem =
                    imagensPorEstado[
                      endereco.uf
                    ];

                  return (

                    <article
                      className="cep-card"
                      key={endereco.cep}
                    >

                      {/* ==================================================
                          IMAGEM
                      ================================================== */}

                      <div className="card-image">

                        {imagem ? (

                          <img
                            src={imagem}
                            alt={`Imagem representando ${endereco.estado}`}
                          />

                        ) : (

                          <div className="no-image">

                            <span>
                              📍
                            </span>

                            <p>
                              Imagem do estado
                            </p>

                          </div>

                        )}

                        <span className="card-number">

                          {String(
                            index + 1
                          ).padStart(2, "0")}

                        </span>

                      </div>

                      {/* ==================================================
                          INFORMAÇÕES
                      ================================================== */}

                      <div className="card-content">

                        <div className="cep-badge">

                          {endereco.cep}

                        </div>

                        <h4>

                          {endereco.logradouro ||
                            "Endereço não informado"}

                        </h4>

                        <div className="address-info">

                          <div>

                            <span>
                              BAIRRO
                            </span>

                            <strong>

                              {endereco.bairro ||
                                "Não informado"}

                            </strong>

                          </div>

                          <div>

                            <span>
                              CIDADE
                            </span>

                            <strong>

                              {endereco.localidade ||
                                "Não informado"}

                            </strong>

                          </div>

                        </div>

                        <div className="card-footer">

                          <span>

                            {endereco.uf}

                            {" — "}

                            {endereco.estado}

                          </span>

                          <span className="arrow">
                            →
                          </span>

                        </div>

                      </div>

                    </article>

                  );

                }

              )}

            </div>

          )}

          {/* ==================================================
              NENHUM RESULTADO
          ================================================== */}

          {!carregando &&
            dadosExibidos.length === 0 && (

              <div className="empty-state">

                {filtro
                  ? "Nenhum endereço corresponde à busca."
                  : "Nenhum endereço encontrado."}

              </div>

            )}

        </section>

        {/* ==================================================
            API
        ================================================== */}

        <section className="api-section">

          <div className="api-icon">
            {"</>"}
          </div>

          <div>

            <span className="section-label">
              API UTILIZADA
            </span>

            <h3>
              ViaCEP
            </h3>

            <p>

              Os dados dos endereços são obtidos através
              de uma requisição HTTP utilizando{" "}

              <strong>
                fetch
              </strong>.

            </p>

            <code>
              https://viacep.com.br/ws/{"{CEP}"}/json/
            </code>

          </div>

        </section>

      </main>

      {/* ==================================================
          FOOTER
      ================================================== */}

      <footer>

        <div>

          <strong>
            BuscaCEP
          </strong>

          <span>
            Projeto desenvolvido em React
          </span>

        </div>

        <span>
          Consulta de CEP com API ViaCEP
        </span>

      </footer>

    </div>

  );
}

export default App;