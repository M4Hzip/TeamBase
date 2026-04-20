import { useState, useEffect, useRef } from "react";
import "../styles/MemberForm.css";

function validate(fields) {
  const errors = {};
  if (!fields.name.trim() || fields.name.trim().length < 2)
    errors.name = "Nome deve ter pelo menos 2 caracteres.";

  if (
    !fields.email.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)
  )
    errors.email = "Digite um email válido.";

  if (!fields.phone.trim() || fields.phone.trim().length < 7)
    errors.phone = "Digite um telefone válido.";

  return errors;
}

export default function MemberForm({ member, onSubmit, onClose, loading }) {
  const [fields, setFields] = useState({
    name: member?.name || "",
    email: member?.email || "",
    phone: member?.phone || "",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const firstInputRef = useRef(null);

  useEffect(() => {
    firstInputRef.current?.focus();
  }, []);

  const handleChange = (key, value) => {
    setFields((prev) => ({ ...prev, [key]: value }));

    if (touched[key]) {
      const errs = validate({ ...fields, [key]: value });
      setErrors((prev) => ({ ...prev, [key]: errs[key] }));
    }
  };

  const handleBlur = (key) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const errs = validate(fields);
    setErrors((prev) => ({ ...prev, [key]: errs[key] }));
  };

  const handleSubmit = () => {
    const allTouched = { name: true, email: true, phone: true };
    setTouched(allTouched);

    const errs = validate(fields);
    setErrors(errs);

    if (Object.keys(errs).length === 0) {
      onSubmit(fields);
    }
  };

  const isEdit = !!member;

  return (
    <div
      className="modal-overlay"
      onClick={(e) =>
        e.target === e.currentTarget && onClose()
      }
    >
      <div className="modal">
        <div className="modal-header">
          <h2>
            {isEdit ? "Editar Membro" : "Novo Membro"}
          </h2>

          <button
            className="modal-close"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label>Nome</label>
            <input
              ref={firstInputRef}
              type="text"
              value={fields.name}
              onChange={(e) =>
                handleChange("name", e.target.value)
              }
              onBlur={() => handleBlur("name")}
            />
            {errors.name && (
              <span className="error">
                {errors.name}
              </span>
            )}
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={fields.email}
              onChange={(e) =>
                handleChange("email", e.target.value)
              }
              onBlur={() => handleBlur("email")}
            />
            {errors.email && (
              <span className="error">
                {errors.email}
              </span>
            )}
          </div>

          <div className="form-group">
            <label>Telefone</label>
            <input
              type="tel"
              value={fields.phone}
              onChange={(e) =>
                handleChange("phone", e.target.value)
              }
              onBlur={() => handleBlur("phone")}
            />
            {errors.phone && (
              <span className="error">
                {errors.phone}
              </span>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button
            className="btn btn-secondary"
            onClick={onClose}
            disabled={loading}
          >
            Cancelar
          </button>

          <button
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading
              ? "Salvando..."
              : isEdit
              ? "Salvar"
              : "Adicionar"}
          </button>
        </div>
      </div>
    </div>
  );
}s