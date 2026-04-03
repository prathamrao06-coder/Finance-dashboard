const RoleToggle = ({ role, onRoleChange }) => {
  return (
    <div className="flex items-center space-x-2 bg-white p-3 rounded-lg shadow border border-gray-200">
      <label className="text-sm font-medium text-gray-700">Role:</label>
      <select 
        value={role} 
        onChange={(e) => onRoleChange(e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-sm"
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
};

export default RoleToggle;

