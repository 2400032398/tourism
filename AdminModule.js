import React from 'react';
import { CheckCircle, XCircle, Info } from 'lucide-react';

const AdminModule = ({ homestays, setHomestays }) => {
  
  const handleStatusChange = (id, newStatus) => {
    const updated = homestays.map(stay => 
      stay.id === id ? { ...stay, status: newStatus } : stay
    );
    setHomestays(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Homestay Verification Queue</h2>
        <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
          {homestays.filter(s => s.status === 'Pending').length} Pending Requests
        </span>
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Homestay Name</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Host</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Location</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {homestays.map((stay) => (
              <tr key={stay.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 font-medium text-gray-900">{stay.name}</td>
                <td className="px-6 py-4 text-gray-600">{stay.host}</td>
                <td className="px-6 py-4 text-gray-600">{stay.location}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    stay.status === 'Approved' ? 'bg-green-100 text-green-700' : 
                    stay.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                  }`}>
                    {stay.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-3">
                    {stay.status === 'Pending' && (
                      <>
                        <button 
                          onClick={() => handleStatusChange(stay.id, 'Approved')}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition"
                          title="Approve"
                        >
                          <CheckCircle size={20} />
                        </button>
                        <button 
                          onClick={() => handleStatusChange(stay.id, 'Rejected')}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                          title="Reject"
                        >
                          <XCircle size={20} />
                        </button>
                      </>
                    )}
                    <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition">
                      <Info size={20} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminModule;