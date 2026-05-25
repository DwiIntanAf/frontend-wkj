import React, { useEffect, useState } from "react";
import {
  CreateFunctionData,
  FunctionContent,
  functionService,
  UpdateFunctionData,
} from "../../../services/Tentang/FunctionService";
import Navbar from "../../../component/includes/navbar";
import Sidebar from "../../../component/includes/sidebar";
import { Pencil, Trash2, Plus, Calendar } from "lucide-react";

const FunctionManagement = () => {
  const [functions, setFunctions] = useState<FunctionContent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isErrorModalOpen, setIsErrorModalOpen] = useState<boolean>(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState<boolean>(false);
  const [editingFunction, setEditingFunction] = useState<FunctionContent | null>(null);
  const [newFunction, setNewFunction] = useState<CreateFunctionData>({ description: "" });
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  useEffect(() => {
    fetchFunctions();
  }, []);

  const fetchFunctions = async () => {
    setLoading(true);
    try {
      const response = await functionService.getFunctions();
      setFunctions(Array.isArray(response) ? response : []);
    } catch (err) {
      setError("Failed to fetch functions");
      setIsErrorModalOpen(true);
      console.error("Error fetching functions:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateFunction = async () => {
    if (!newFunction.description.trim()) {
      setError("Function description cannot be empty");
      setIsErrorModalOpen(true);
      return;
    }

    try {
      await functionService.createFunction(newFunction);
      await fetchFunctions();
      setSuccessMessage("Function created successfully");
      setIsSuccessModalOpen(true);
      setNewFunction({ description: "" });
      setIsModalOpen(false);
    } catch (err) {
      setError("Failed to create function");
      setIsErrorModalOpen(true);
    }
  };

  const handleUpdateFunction = async () => {
    if (!editingFunction) return;

    try {
      const updatedData: UpdateFunctionData = {
        id: editingFunction.id,
        description: editingFunction.description,
      };
      await functionService.updateFunction(updatedData);
      await fetchFunctions();
      setSuccessMessage("Function updated successfully");
      setIsSuccessModalOpen(true);
      setEditingFunction(null);
      setIsModalOpen(false);
    } catch (err) {
      setError("Failed to update function");
      setIsErrorModalOpen(true);
    }
  };

  const handleDeleteFunction = async (functionId: number) => {
    if (!window.confirm("Are you sure you want to delete this function?")) return;

    try {
      await functionService.deleteFunction(functionId);
      await fetchFunctions();
      setSuccessMessage("Function deleted successfully");
      setIsSuccessModalOpen(true);
    } catch (err) {
      setError("Failed to delete function");
      setIsErrorModalOpen(true);
    }
  };

  const truncateDescription = (text: string, maxLength: number = 180) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  const filteredFunctions = functions.filter((f) =>
    f.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalFunctions = filteredFunctions.length;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar  />

        <div className="flex-1 p-4 md:p-6 mt-14">
          <div className="max-w-7xl mx-auto">
            {/* Header - Persis seperti gambar */}
            <div className="bg-white rounded-3xl shadow-sm p-6 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center">
                  <span className="text-white text-3xl">📋</span>
                </div>
                <div>
                  <h1 className="text-3xl font-semibold text-gray-900">Function Management</h1>
                  <p className="text-gray-500 text-sm mt-1">Manage your company functions content</p>
                </div>
              </div>

              <button
                onClick={() => {
                  setIsModalOpen(true);
                  setEditingFunction(null);
                  setNewFunction({ description: "" });
                }}
                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-2xl font-medium transition-all active:scale-95"
              >
                <Plus className="w-5 h-5" />
                Add New Function
              </button>
            </div>

            {/* Search Bar */}
            <div className="mb-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search function content..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-2xl py-4 pl-12 pr-6 focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400 transition-all"
                />
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400">🔍</div>
              </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b">
                    <th className="px-8 py-5 text-left font-medium text-gray-600 w-20">ID</th>
                    <th className="px-8 py-5 text-left font-medium text-gray-600">DESCRIPTION</th>
                    <th className="px-8 py-5 text-left font-medium text-gray-600 w-40">CREATED AT</th>
                    <th className="px-8 py-5 text-left font-medium text-gray-600 w-40">UPDATED AT</th>
                    <th className="px-8 py-5 text-right font-medium text-gray-600 w-32">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredFunctions.map((f) => (
                    <tr key={f.id} className="hover:bg-gray-50 transition-colors">
                      {/* ID Circle */}
                      <td className="px-8 py-6">
                        <div className="w-9 h-9 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold text-lg">
                          {f.id}
                        </div>
                      </td>

                      {/* Description */}
                      <td className="px-8 py-6">
                        <div className="text-gray-700 leading-relaxed">
                          "{truncateDescription(f.description)}"
                        </div>
                      </td>

                      {/* Created At */}
                      <td className="px-8 py-6 text-gray-500">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {new Date(f.created_at).toLocaleDateString('id-ID', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </div>
                      </td>

                      {/* Updated At */}
                      <td className="px-8 py-6 text-gray-500">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {new Date(f.updated_at).toLocaleDateString('id-ID', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-8 py-6">
                        <div className="flex items-center justify-end gap-4">
                          <button
                            onClick={() => {
                              setEditingFunction(f);
                              setIsModalOpen(true);
                            }}
                            className="p-3 text-blue-500 hover:bg-blue-50 rounded-2xl transition-all hover:scale-110"
                            title="Edit"
                          >
                            <Pencil className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleDeleteFunction(f.id)}
                            className="p-3 text-red-500 hover:bg-red-50 rounded-2xl transition-all hover:scale-110"
                            title="Delete"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredFunctions.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-20 text-center text-gray-400">
                        No functions found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Total Functions Footer */}
            <div className="bg-white rounded-3xl shadow-sm mt-6 p-6 text-center">
              <p className="text-gray-600 font-medium">
                Total Functions: <span className="text-gray-900">{totalFunctions}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Add/Edit */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 w-full max-w-2xl">
            <h2 className="text-2xl font-semibold mb-6">
              {editingFunction ? "Edit Function" : "Add New Function"}
            </h2>
            <textarea
              value={editingFunction ? editingFunction.description : newFunction.description}
              onChange={(e) => {
                if (editingFunction) {
                  setEditingFunction({ ...editingFunction, description: e.target.value });
                } else {
                  setNewFunction({ description: e.target.value });
                }
              }}
              placeholder="Enter function description..."
              className="w-full border border-gray-300 rounded-2xl px-6 py-4 h-48 resize-y focus:outline-none focus:border-purple-500 text-base"
            />
            <div className="flex gap-4 mt-8">
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-4 border border-gray-300 rounded-2xl font-medium hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={editingFunction ? handleUpdateFunction : handleCreateFunction}
                className="flex-1 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-2xl font-medium transition-all"
              >
                {editingFunction ? "Update Function" : "Create Function"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {isSuccessModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/60 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center">
            <h2 className="text-2xl font-bold text-green-600 mb-4">Success</h2>
            <p className="text-gray-700 mb-6">{successMessage}</p>
            <button
              onClick={() => setIsSuccessModalOpen(false)}
              className="bg-green-500 text-white px-10 py-3 rounded-2xl hover:bg-green-600"
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* Error Modal */}
      {isErrorModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/60 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
            <p className="text-gray-700 mb-6">{error}</p>
            <button
              onClick={() => setIsErrorModalOpen(false)}
              className="bg-red-500 text-white px-10 py-3 rounded-2xl hover:bg-red-600"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FunctionManagement;