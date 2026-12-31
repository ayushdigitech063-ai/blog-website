import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaCog, FaEdit, FaList, FaPenNib, FaPlus, FaTimes, FaTrash } from 'react-icons/fa';
import Loader from '../../components/ui/Loader';
import {
  addPhrasesToKeyword,
  createKeyword,
  deleteKeyword,
  deletePhraseFromKeyword,
  editPhraseInKeyword,
  listKeywordsAdmin,
  toggleKeywordStatus,
  updateKeyword,
  upsertSection,
} from '../../services/writeForUsService';
import {
  addPhrasesSchema,
  createKeywordSchema,
  deletePhraseSchema,
  editPhraseSchema,
  toggleKeywordStatusSchema,
  updateKeywordSchema,
  updateSectionSchema,
} from '../../validations/writeForUsSchema';

export default function AdminWriteForUs() {
  const [section, setSection] = useState({ heading: '', subHeading: '', description: '' });
  const [sectionModalOpen, setSectionModalOpen] = useState(false);
  const [savingSection, setSavingSection] = useState(false);

  const [keywords, setKeywords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Create / Edit Keyword modal
  const [kwModalOpen, setKwModalOpen] = useState(false);
  const [editingKw, setEditingKw] = useState(null);
  const [kwName, setKwName] = useState('');
  const [kwPhrases, setKwPhrases] = useState('');
  const [kwOrder, setKwOrder] = useState('0');
  const [savingKw, setSavingKw] = useState(false);

  // Phrases modal
  const [phrasesKw, setPhrasesKw] = useState(null);
  const [newPhraseInput, setNewPhraseInput] = useState('');
  const [editingPhrase, setEditingPhrase] = useState(null); // { oldPhrase, newPhrase }

  const loadKeywords = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await listKeywordsAdmin();
      if (data?.section) {
        setSection({
          heading: data.section.heading || '',
          subHeading: data.section.subHeading || '',
          description: data.section.description || '',
        });
      }
      const list = Array.isArray(data)
        ? data
        : data?.keywords || data?.items || [];
      setKeywords(list);
      setPhrasesKw((prev) =>
        prev ? list.find((item) => item._id === prev._id) || null : null
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to load keywords';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadKeywords();
  }, [loadKeywords]);

  const handleSaveSection = async (e) => {
    e.preventDefault();
    const parsed = updateSectionSchema.safeParse(section);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message || 'Invalid section data');
      return;
    }
    try {
      setSavingSection(true);
      await upsertSection(parsed.data);
      toast.success('Section updated successfully');
      setSectionModalOpen(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update section');
    } finally {
      setSavingSection(false);
    }
  };

  const openCreateKeyword = () => {
    setEditingKw(null);
    setKwName('');
    setKwPhrases('');
    setKwOrder('0');
    setKwModalOpen(true);
  };

  const openEditKeyword = (kw) => {
    setEditingKw(kw);
    setKwName(kw.keyword || '');
    setKwPhrases('');
    setKwOrder(String(kw.order ?? 0));
    setKwModalOpen(true);
  };

  const handleSaveKeyword = async (e) => {
    e.preventDefault();
    if (editingKw) {
      const parsed = updateKeywordSchema.safeParse({
        keyword: kwName,
        order: Number(kwOrder || 0),
      });
      if (!parsed.success) {
        toast.error(parsed.error.issues[0]?.message || 'Invalid keyword data');
        return;
      }
      try {
        setSavingKw(true);
        await updateKeyword(editingKw._id, parsed.data);
        toast.success('Keyword updated');
        setKwModalOpen(false);
        await loadKeywords();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Failed to update keyword');
      } finally {
        setSavingKw(false);
      }
    } else {
      const phrasesArr = kwPhrases
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean);
      const parsed = createKeywordSchema.safeParse({
        keyword: kwName,
        phrases: phrasesArr,
        order: Number(kwOrder || 0),
        isActive: true,
      });
      if (!parsed.success) {
        toast.error(parsed.error.issues[0]?.message || 'Invalid keyword data');
        return;
      }
      try {
        setSavingKw(true);
        await createKeyword(parsed.data);
        toast.success('Keyword created');
        setKwModalOpen(false);
        await loadKeywords();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Failed to create keyword');
      } finally {
        setSavingKw(false);
      }
    }
  };

  const handleToggleStatus = async (kw) => {
    const parsed = toggleKeywordStatusSchema.safeParse({ isActive: !kw.isActive });
    if (!parsed.success) return;
    try {
      await toggleKeywordStatus(kw._id, parsed.data.isActive);
      toast.success(`${kw.keyword} ${parsed.data.isActive ? 'activated' : 'deactivated'}`);
      await loadKeywords();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to toggle status');
    }
  };

  const handleDeleteKeyword = async (kw) => {
    if (!window.confirm(`Delete keyword "${kw.keyword}"?`)) return;
    try {
      await deleteKeyword(kw._id);
      toast.success('Keyword deleted');
      await loadKeywords();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete keyword');
    }
  };

  const handleAddPhrases = async (e) => {
    e.preventDefault();
    if (!phrasesKw) return;
    const phrases = newPhraseInput
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean);
    const parsed = addPhrasesSchema.safeParse({ phrases });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message || 'Enter at least one phrase');
      return;
    }
    try {
      await addPhrasesToKeyword(phrasesKw._id, parsed.data.phrases);
      toast.success('Phrase(s) added');
      setNewPhraseInput('');
      await loadKeywords();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to add phrases');
    }
  };

  const handleEditPhraseSubmit = async (e) => {
    e.preventDefault();
    if (!phrasesKw || !editingPhrase) return;
    const parsed = editPhraseSchema.safeParse(editingPhrase);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message || 'Invalid phrase');
      return;
    }
    try {
      await editPhraseInKeyword(
        phrasesKw._id,
        parsed.data.oldPhrase,
        parsed.data.newPhrase
      );
      toast.success('Phrase updated');
      setEditingPhrase(null);
      await loadKeywords();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to edit phrase');
    }
  };

  const handleDeletePhrase = async (phrase) => {
    if (!phrasesKw) return;
    const parsed = deletePhraseSchema.safeParse({ phrase });
    if (!parsed.success) return;
    try {
      await deletePhraseFromKeyword(phrasesKw._id, parsed.data.phrase);
      toast.success('Phrase deleted');
      await loadKeywords();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete phrase');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2.5 text-2xl font-bold text-dark-navy">
            <FaPenNib className="text-primary" />
            Write for Us
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage section details, keywords, and search phrases ({keywords.length})
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setSectionModalOpen(true)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-white px-4 py-2.5 text-sm font-semibold text-dark-navy hover:border-primary hover:text-primary"
          >
            <FaCog className="text-xs" />
            Section Settings
          </button>

          <button
            type="button"
            onClick={openCreateKeyword}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary/90"
          >
            <FaPlus className="text-xs" />
            Add Keyword
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader text="Loading keywords..." />
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      ) : keywords.length === 0 ? (
        <div className="rounded-xl border border-border bg-white p-10 text-center text-sm text-text-secondary">
          No keywords found. Click &quot;Add Keyword&quot; to create one.
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-background text-xs font-semibold uppercase tracking-wider text-text-secondary">
                <tr>
                  <th className="px-6 py-3.5">Keyword</th>
                  <th className="px-6 py-3.5">Phrases</th>
                  <th className="px-6 py-3.5">Order</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {keywords.map((kw) => (
                  <tr key={kw._id} className="hover:bg-background/60">
                    <td className="px-6 py-4 font-semibold text-dark-navy">
                      {kw.keyword}
                    </td>
                    <td className="px-6 py-4 text-text-secondary">
                      {(kw.phrases || []).length} phrases
                    </td>
                    <td className="px-6 py-4 text-text-secondary">{kw.order ?? 0}</td>
                    <td className="px-6 py-4">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(kw)}
                        className={`inline-flex cursor-pointer rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          kw.isActive !== false
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {kw.isActive !== false ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setPhrasesKw(kw);
                            setNewPhraseInput('');
                            setEditingPhrase(null);
                          }}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-primary hover:border-primary"
                        >
                          <FaList />
                          Phrases
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditKeyword(kw)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-dark-navy hover:border-primary hover:text-primary"
                        >
                          <FaEdit />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteKeyword(kw)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                        >
                          <FaTrash />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Section Settings Modal */}
      {sectionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-border bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-lg font-bold text-dark-navy">Section Settings</h3>
              <button
                type="button"
                onClick={() => setSectionModalOpen(false)}
                className="cursor-pointer rounded-lg p-1.5 text-text-secondary hover:bg-background"
              >
                <FaTimes />
              </button>
            </div>
            <form onSubmit={handleSaveSection} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-dark-navy">
                  Heading *
                </label>
                <input
                  type="text"
                  value={section.heading}
                  onChange={(e) =>
                    setSection((prev) => ({ ...prev, heading: e.target.value }))
                  }
                  placeholder="Find Guest Blogging Opportunities (Advanced Google Search)"
                  className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-dark-navy">
                  Subheading
                </label>
                <input
                  type="text"
                  value={section.subHeading}
                  onChange={(e) =>
                    setSection((prev) => ({ ...prev, subHeading: e.target.value }))
                  }
                  placeholder="Google Advanced Search for finding guest blogging opportunities."
                  className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-dark-navy">
                  Description
                </label>
                <input
                  type="text"
                  value={section.description}
                  onChange={(e) =>
                    setSection((prev) => ({ ...prev, description: e.target.value }))
                  }
                  placeholder='Keyword or Topic + "write for us" Examples mentioned below'
                  className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
                />
              </div>
              <div className="flex justify-end gap-3 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={() => setSectionModalOpen(false)}
                  className="cursor-pointer rounded-lg border border-border px-4 py-2 text-sm font-semibold text-text-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingSection}
                  className="cursor-pointer rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white disabled:opacity-60"
                >
                  {savingSection ? 'Saving...' : 'Save Section'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create / Edit Keyword Modal */}
      {kwModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4">
          <div className="w-full max-w-md rounded-2xl border border-border bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-lg font-bold text-dark-navy">
                {editingKw ? 'Edit Keyword' : 'Add Keyword'}
              </h3>
              <button
                type="button"
                onClick={() => setKwModalOpen(false)}
                className="cursor-pointer rounded-lg p-1.5 text-text-secondary hover:bg-background"
              >
                <FaTimes />
              </button>
            </div>
            <form onSubmit={handleSaveKeyword} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-dark-navy">
                  Keyword *
                </label>
                <input
                  type="text"
                  value={kwName}
                  onChange={(e) => setKwName(e.target.value)}
                  placeholder="e.g. Digital Marketing"
                  className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
                />
              </div>
              {!editingKw && (
                <div>
                  <label className="mb-1 block text-xs font-semibold text-dark-navy">
                    Phrases (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={kwPhrases}
                    onChange={(e) => setKwPhrases(e.target.value)}
                    placeholder='e.g. "write for us", "guest post"'
                    className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
                  />
                </div>
              )}
              <div>
                <label className="mb-1 block text-xs font-semibold text-dark-navy">
                  Order
                </label>
                <input
                  type="number"
                  min="0"
                  value={kwOrder}
                  onChange={(e) => setKwOrder(e.target.value)}
                  className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
                />
              </div>
              <div className="flex justify-end gap-3 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={() => setKwModalOpen(false)}
                  className="cursor-pointer rounded-lg border border-border px-4 py-2 text-sm font-semibold text-text-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingKw}
                  className="cursor-pointer rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white disabled:opacity-60"
                >
                  {savingKw ? 'Saving...' : editingKw ? 'Save Changes' : 'Create Keyword'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Manage Phrases Modal */}
      {phrasesKw && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-lg font-bold text-dark-navy">
                Phrases for &quot;{phrasesKw.keyword}&quot;
              </h3>
              <button
                type="button"
                onClick={() => setPhrasesKw(null)}
                className="cursor-pointer rounded-lg p-1.5 text-text-secondary hover:bg-background"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleAddPhrases} className="mt-4 flex gap-2">
              <input
                type="text"
                value={newPhraseInput}
                onChange={(e) => setNewPhraseInput(e.target.value)}
                placeholder="Add phrases (comma-separated)..."
                className="flex-1 rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white"
              >
                <FaPlus className="text-xs" />
                Add
              </button>
            </form>

            <div className="mt-4 space-y-2">
              {(phrasesKw.phrases || []).length === 0 ? (
                <p className="py-4 text-center text-sm text-text-secondary">
                  No phrases added yet.
                </p>
              ) : (
                (phrasesKw.phrases || []).map((phrase, idx) => (
                  <div
                    key={`${phrase}-${idx}`}
                    className="flex items-center justify-between gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm"
                  >
                    {editingPhrase?.oldPhrase === phrase ? (
                      <form
                        onSubmit={handleEditPhraseSubmit}
                        className="flex flex-1 items-center gap-2"
                      >
                        <input
                          type="text"
                          value={editingPhrase.newPhrase}
                          onChange={(e) =>
                            setEditingPhrase((prev) => ({
                              ...prev,
                              newPhrase: e.target.value,
                            }))
                          }
                          className="flex-1 rounded border border-border bg-white px-2 py-1 text-sm"
                        />
                        <button
                          type="submit"
                          className="cursor-pointer rounded bg-primary px-2.5 py-1 text-xs font-semibold text-white"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingPhrase(null)}
                          className="cursor-pointer text-xs text-text-secondary"
                        >
                          Cancel
                        </button>
                      </form>
                    ) : (
                      <>
                        <span className="text-dark-navy">{phrase}</span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setEditingPhrase({ oldPhrase: phrase, newPhrase: phrase })
                            }
                            className="cursor-pointer text-primary hover:opacity-75"
                          >
                            <FaEdit />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeletePhrase(phrase)}
                            className="cursor-pointer text-red-600 hover:opacity-75"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
