import { useState, useEffect } from "react";
import Header from "./components/Header";
import StatsBar from "./components/StatsBar";
import SearchBar from "./components/SearchBar";
import MemberList from "./components/MemberList";
import MemberForm from "./components/MemberForm";
import "./styles/App.css";
import "./styles/animations.css"; 

const API = "http://localhost:3001/api";

export default function App() {
  const [members, setMembers] = useState([]);
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadMembers();
  }, []);

  useEffect(() => {
    const q = searchQuery.toLowerCase();
    setFilteredMembers(
      members.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.email.toLowerCase().includes(q) ||
          m.phone.includes(q)
      )
    );
  }, [searchQuery, members]);

  async function loadMembers() {
    try {
      const res = await fetch(`${API}/members`);
      const data = await res.json();

      const mapped = data.map((m) => ({
        id: m._id,
        name: m.name,
        email: m.email,
        phone: m.phone,
        createdAt: m.createdAt,
      }));

      setMembers(mapped);
      setFilteredMembers(mapped);
    } catch (err) {
      console.error(err);
    }
  }

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  const handleAddMember = async (data) => {
    setLoading(true);

    try {
      const res = await fetch(`${API}/members`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const newMember = await res.json();

      const mapped = {
        id: newMember._id,
        name: newMember.name,
        email: newMember.email,
        phone: newMember.phone,
        createdAt: newMember.createdAt,
      };

      setMembers((prev) => [mapped, ...prev]);
      setModalOpen(false);
      showToast(`${data.name} added successfully!`);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  const handleEditMember = async (data) => {
    setLoading(true);

    try {
      const res = await fetch(`${API}/members/${editingMember.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const updated = await res.json();

      setMembers((prev) =>
        prev.map((m) =>
          m.id === editingMember.id
            ? {
                id: updated._id,
                name: updated.name,
                email: updated.email,
                phone: updated.phone,
                createdAt: updated.createdAt,
              }
            : m
        )
      );

      showToast(`${data.name} updated successfully!`);
    } catch (err) {
      console.error(err);
    }

    setEditingMember(null);
    setModalOpen(false);
    setLoading(false);
  };

  const handleDeleteMember = async (id) => {
    try {
      await fetch(`${API}/members/${id}`, {
        method: "DELETE",
      });

      setMembers((prev) => prev.filter((m) => m.id !== id));
      showToast("Member removed", "error");
    } catch (err) {
      console.error(err);
    }
  };

  const openEdit = (member) => {
    setEditingMember(member);
    setModalOpen(true);
  };

  const openAdd = () => {
    setEditingMember(null);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingMember(null);
  };

  return (
    <div className="app">
      <div className="app-bg" />

      <Header />

      <main className="app-main">
        <StatsBar
          total={members.length}
          filtered={filteredMembers.length}
          searchQuery={searchQuery}
        />

        <SearchBar
          query={searchQuery}
          onChange={setSearchQuery}
          onAdd={openAdd}
          count={filteredMembers.length}
        />

        <MemberList
          members={filteredMembers}
          onEdit={openEdit}
          onDelete={handleDeleteMember}
          searchQuery={searchQuery}
        />
      </main>

      {modalOpen && (
        <MemberForm
          member={editingMember}
          onSubmit={editingMember ? handleEditMember : handleAddMember}
          onClose={closeModal}
          loading={loading}
        />
      )}

      {toast && (
        <div className={`toast toast--${toast.type}`}>
          <span className="toast-icon">
            {toast.type === "success" ? "✓" : "✕"}
          </span>
          {toast.message}
        </div>
      )}
    </div>
  );
}
