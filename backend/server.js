require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const validator = require('validator');
const Member = require('./models/Member');

const app = express();
const PORT = process.env.PORT || 3001;

// ── MongoDB Atlas ────────────────────────────────────────────────
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("✅ MongoDB conectado"))
.catch(err => console.error("❌ Erro Mongo:", err));

// ── Middlewares ────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Validação ────────────────────────────────────────────────
function validate(data) {
  const errors = {};

  if (!data.name || data.name.trim().length < 2)
    errors.name = 'Nome deve ter pelo menos 2 caracteres.';
  else if (data.name.trim().length > 80)
    errors.name = 'Nome deve ter no máximo 80 caracteres.';

  if (!data.email || !validator.isEmail(String(data.email)))
    errors.email = 'Informe um e-mail válido.';

  const digits = String(data.phone || '').replace(/\D/g, '');
  if (!digits || digits.length < 10 || digits.length > 11)
    errors.phone = 'Telefone inválido. Use (XX) XXXXX-XXXX.';

  return errors;
}

// ── GET members ────────────────────────────────────────────────
app.get('/api/members', async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};

    if (search && search.trim()) {
      const re = new RegExp(search.trim(), 'i');
      query = { $or: [{ name: re }, { email: re }, { phone: re }] };
    }

    const members = await Member
      .find(query)
      .sort({ createdAt: -1 });

    res.json(members);

  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar membros.' });
  }
});

// ── GET member ────────────────────────────────────────────────
app.get('/api/members/:id', async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);

    if (!member)
      return res.status(404).json({
        error: 'Membro não encontrado.'
      });

    res.json(member);

  } catch {
    res.status(500).json({
      error: 'Erro interno.'
    });
  }
});

// ── POST member ────────────────────────────────────────────────
app.post('/api/members', async (req, res) => {

  const errors = validate(req.body);

  if (Object.keys(errors).length)
    return res.status(400).json({ errors });

  try {

    const email = req.body.email.trim().toLowerCase();

    const existing = await Member.findOne({ email });

    if (existing)
      return res.status(400).json({
        errors: {
          email: 'Este e-mail já está cadastrado.'
        }
      });

    const member = await Member.create({
      name: req.body.name.trim(),
      email,
      phone: req.body.phone.trim()
    });

    res.status(201).json(member);

  } catch {
    res.status(500).json({
      error: 'Erro ao criar membro.'
    });
  }
});

// ── PUT member ────────────────────────────────────────────────
app.put('/api/members/:id', async (req, res) => {

  const errors = validate(req.body);

  if (Object.keys(errors).length)
    return res.status(400).json({ errors });

  try {

    const email = req.body.email.trim().toLowerCase();
    const id = req.params.id;

    const existing = await Member.findOne({
      email,
      _id: { $ne: id }
    });

    if (existing)
      return res.status(400).json({
        errors: {
          email: 'Este e-mail já está cadastrado.'
        }
      });

    const member = await Member.findByIdAndUpdate(
      id,
      {
        name: req.body.name.trim(),
        email,
        phone: req.body.phone.trim()
      },
      { new: true }
    );

    if (!member)
      return res.status(404).json({
        error: 'Membro não encontrado.'
      });

    res.json(member);

  } catch {
    res.status(500).json({
      error: 'Erro ao atualizar.'
    });
  }
});

// ── DELETE member ────────────────────────────────────────────────
app.delete('/api/members/:id', async (req, res) => {

  try {

    const deleted = await Member.findByIdAndDelete(req.params.id);

    if (!deleted)
      return res.status(404).json({
        error: 'Membro não encontrado.'
      });

    res.json({ success: true });

  } catch {
    res.status(500).json({
      error: 'Erro ao remover.'
    });
  }
});

// ── STATS ────────────────────────────────────────────────
app.get('/api/stats', async (req, res) => {
  try {

    const total = await Member.countDocuments();

    res.json({ total });

  } catch {
    res.status(500).json({
      error: 'Erro interno.'
    });
  }
});

// ── Start ────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Backend rodando na porta ${PORT}`);
});