export default function DeleteCardConfirmation({
  cardName,
  onConfirm,
  onCancel,
}) {
  return (
    <div className='popup__form'>
      <p>
        Tem certeza que deseja excluir "{cardName}"? Esta ação não pode ser
        desfeita.
      </p>
      <button
        className='button popup__button'
        type='button'
        onClick={onConfirm}
      >
        Excluir
      </button>
      <button
        className='button popup__button popup__button_type_secondary'
        type='button'
        onClick={onCancel}
      >
        Cancelar
      </button>
    </div>
  );
}
