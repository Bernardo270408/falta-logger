export const ESTADO_INICIAL_MATERIA = {
    nome: '',
    professor: '',
    area: '',
    faltasPreRegistro: '0',
    limiteFaltas: '',
};

export const ERROS_INICIAIS_MATERIA = {
    nome: '',
    area: '',
    faltasPreRegistro: '',
    limiteFaltas: '',
    geral: '',
};

export function normalizarNome(str = '') {
    return str.trim().toLowerCase();
}

export function obterAreasUnicas(materias, ignorarId = null) {
    return [
        ...new Set(
            Object.entries(materias || {})
                .filter(([id]) => !ignorarId || id !== ignorarId)
                .map(([, m]) => m.area?.trim())
                .filter(Boolean)
        ),
    ];
}

export function validarFormularioMateria(form, materias, ignorarId = null) {
    const erros = { ...ERROS_INICIAIS_MATERIA };
    let valido = true;

    if (!form.nome.trim()) {
        erros.nome = 'O nome da matéria é obrigatório.';
        valido = false;
    } else {
        const nomeNormalizado = normalizarNome(form.nome);
        const duplicada = Object.entries(materias || {}).some(
            ([id, m]) =>
                normalizarNome(m.nome) === nomeNormalizado &&
                (!ignorarId || id !== ignorarId)
        );
        if (duplicada) {
            erros.nome = 'Já existe uma matéria com esse nome.';
            valido = false;
        }
    }

    if (!form.area.trim()) {
        erros.area = 'A área de conhecimento é obrigatória.';
        valido = false;
    }

    const preReg = Number(form.faltasPreRegistro);
    if (
        form.faltasPreRegistro.trim() === '' ||
        !Number.isInteger(preReg) ||
        Number.isNaN(preReg) ||
        preReg < 0
    ) {
        erros.faltasPreRegistro =
            'Informe um número inteiro maior ou igual a 0.';
        valido = false;
    }

    const limite = Number(form.limiteFaltas);
    if (
        form.limiteFaltas.trim() === '' ||
        !Number.isInteger(limite) ||
        Number.isNaN(limite) ||
        limite <= 0
    ) {
        erros.limiteFaltas = 'Informe um número inteiro maior que 0.';
        valido = false;
    }

    return { valido, erros };
}

export function montarPayloadMateria(form) {
    return {
        nome: form.nome.trim(),
        professor: form.professor.trim(),
        area: form.area.trim(),
        faltasPreRegistro: Number(form.faltasPreRegistro),
        limiteFaltas: Number(form.limiteFaltas),
    };
}