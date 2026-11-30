import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { useApp } from '../context/AppContext';
import {
  ERROS_INICIAIS_MATERIA,
  ESTADO_INICIAL_MATERIA,
  montarPayloadMateria,
  obterAreasUnicas,
  validarFormularioMateria,
} from '../util/materiaValidation';

export function useMateriaForm({ visivel, materiaInicial, onFechar, onSalvar }) {
  const { materias, adicionarMateria, editarMateria, excluirMateria, isLoading } =
    useApp();

  const modoEdicao = materiaInicial !== null;
  const ignorarId = modoEdicao ? materiaInicial?.id : null;

  const [form, setForm] = useState(ESTADO_INICIAL_MATERIA);
  const [erros, setErros] = useState(ERROS_INICIAIS_MATERIA);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    if (!visivel) return;

    if (modoEdicao && materiaInicial) {
      setForm({
        nome: materiaInicial.nome ?? '',
        professor: materiaInicial.professor ?? '',
        area: materiaInicial.area ?? '',
        faltasPreRegistro: String(materiaInicial.faltasPreRegistro ?? '0'),
        limiteFaltas: String(materiaInicial.limiteFaltas ?? ''),
      });
    } else {
      setForm(ESTADO_INICIAL_MATERIA);
    }
    setErros(ERROS_INICIAIS_MATERIA);
  }, [visivel, materiaInicial, modoEdicao]);

  const areasUnicas = obterAreasUnicas(materias, ignorarId);

  function atualizarCampo(campo, valor) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
    setErros((prev) => ({ ...prev, [campo]: '', geral: '' }));
  }

  async function salvar() {
    const { valido, erros: novosErros } = validarFormularioMateria(
      form,
      materias,
      ignorarId
    );
    if (!valido) {
      setErros(novosErros);
      return;
    }

    const payload = montarPayloadMateria(form);
    setSalvando(true);
    try {
      if (modoEdicao) {
        await editarMateria(materiaInicial.id, payload);
        onSalvar?.(materiaInicial.id);
      } else {
        const novoId = await adicionarMateria(payload);
        onSalvar?.(novoId);
      }
      onFechar();
    } catch (e) {
      setErros((prev) => ({
        ...prev,
        geral: e.message || 'Erro ao salvar. Tente novamente.',
      }));
    } finally {
      setSalvando(false);
    }
  }

  function confirmarExclusao() {
    Alert.alert(
      'Excluir matéria',
      `Tem certeza que deseja excluir "${materiaInicial?.nome}"?\n\nEsta ação removerá a matéria, todos os seus slots da grade semanal e todos os registros de faltas vinculados. Não é possível desfazer.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            setSalvando(true);
            try {
              await excluirMateria(materiaInicial.id);
              onFechar();
            } catch (e) {
              setErros((prev) => ({
                ...prev,
                geral: e.message || 'Erro ao excluir. Tente novamente.',
              }));
            } finally {
              setSalvando(false);
            }
          },
        },
      ]
    );
  }

  return {
    modoEdicao,
    form,
    erros,
    areasUnicas,
    ocupado: salvando || isLoading,
    atualizarCampo,
    salvar,
    confirmarExclusao,
  };
}