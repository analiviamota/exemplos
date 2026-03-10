const TAXA_MULTA = 0.10;
const PREFIXO_TOKEN = "ID-";
const MILISSEGUNDOS_POR_DIA = 1000 * 60 * 60 * 24;

const formatarNomeTitulo = (nomeBruto) => {
    const partes = nomeBruto.trim().toLowerCase().split(/\s+/);
    
    const capitalizar = (texto) => texto.charAt(0).toUpperCase() + texto.slice(1);

    const primeiro = capitalizar(partes[0]);
    const ultimo = partes.length > 1 ? capitalizar(partes[partes.length - 1]) : "";
    
    return `${primeiro} ${ultimo}`.trim();
};

const converterMoedaParaFloat = (valorString) => {
    return parseFloat(valorString.replace(",", "."));
};

const gerarTokenSeguranca = () => {
    const numAleatorio = Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000;
    const anoAtualCurto = new Date().getFullYear().toString().slice(-2);
    return `${PREFIXO_TOKEN}${numAleatorio}-${anoAtualCurto}`;
};

const processarFinanceiro = (valorBase, dataVencimentoStr) => {
    const hoje = new Date();
    const vencimento = new Date(dataVencimentoStr + "T23:59:59");
    
    let valorFinal = valorBase;
    let houveMulta = false;

    if (hoje > vencimento) {
        valorFinal = Math.ceil(valorBase * (1 + TAXA_MULTA));
        houveMulta = true;
    }

    return { valorFinal, houveMulta };
};

const executarDashboard = () => {
    const elCliente = document.getElementById('cliente').value;
    const elValor = document.getElementById('valor').value;
    const elData = document.getElementById('vencimento').value;
    const painel = document.getElementById('resultadoDashboard');
    const conteudo = document.getElementById('conteudoResultado');

    if (!elCliente || !elValor || !elData) {
        alert("Por favor, preencha todos os campos do dashboard.");
        return;
    }

    const nomeFormatado = formatarNomeTitulo(elCliente);
    const valorNumerico = converterMoedaParaFloat(elValor);
    const { valorFinal, houveMulta } = processarFinanceiro(valorNumerico, elData);
    const token = gerarTokenSeguranca();

    painel.style.display = "block";
    conteudo.innerHTML = `
        <p><strong>Token de Segurança:</strong> <code>${token}</code></p>
        <p><strong>Beneficiário:</strong> ${nomeFormatado}</p>
        <p><strong>Valor Original:</strong> R$ ${valorNumerico.toFixed(2).replace(".", ",")}</p>
        <p><strong>Valor a Pagar:</strong> 
            <span class="${houveMulta ? 'alerta' : 'sucesso'}">
                R$ ${valorFinal.toFixed(2).replace(".", ",")} 
                ${houveMulta ? '(Inclui Multa de 10%)' : '(No Prazo)'}
            </span>
        </p>
    `;
};

document.getElementById('btnProcessar').addEventListener('click', executarDashboard);