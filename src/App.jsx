import { useState, useEffect, useRef } from "react";
import axios from "axios";

// Set base URL for production
const baseURL = import.meta.env?.VITE_API_URL || "";
if (baseURL) {
  axios.defaults.baseURL = baseURL;
}

// Login Page Component
const LoginPage = ({ onLogin, error, loading }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo">
            <i className="fas fa-home"></i>
          </div>
          <h1>Admin Panel</h1>
          <p>Bright Villas Management System</p>
        </div>

        {error && <div className="login-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter admin email"
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>
          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? (
              <span>Signing in...</span>
            ) : (
              <>
                <i className="fas fa-sign-in-alt"></i> Sign In
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

// Sidebar Component
const Sidebar = ({ activeTab, setActiveTab, onLogout, adminName }) => {
  const menuItems = [
    { id: "dashboard", icon: "fa-chart-line", label: "Dashboard" },
    { id: "villas", icon: "fa-home", label: "Villas" },
    { id: "bookings", icon: "fa-calendar-check", label: "Bookings" },
    { id: "users", icon: "fa-users", label: "Users" },
    { id: "contacts", icon: "fa-envelope", label: "Contacts" },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <i className="fas fa-home"></i>
          </div>
          <div>
            <h2>Bright Villas</h2>
            <span>Admin Panel</span>
          </div>
        </div>
      </div>

      <ul className="nav-menu">
        {menuItems.map((item) => (
          <li key={item.id} className="nav-item">
            <a
              className={`nav-link ${activeTab === item.id ? "active" : ""}`}
              onClick={() => setActiveTab(item.id)}>
              <i className={`fas ${item.icon}`}></i>
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="sidebar-footer">
        <div
          style={{
            marginBottom: "12px",
            padding: "12px",
            background: "rgba(99,102,241,0.1)",
            borderRadius: "8px",
          }}>
          <p style={{ fontSize: "12px", color: "var(--text-secondary)" }}>
            Logged in as
          </p>
          <p style={{ fontSize: "14px", fontWeight: "600" }}>{adminName}</p>
        </div>
        <button className="logout-btn" onClick={onLogout}>
          <i className="fas fa-sign-out-alt"></i>
          Logout
        </button>
      </div>
    </aside>
  );
};

// Dashboard Component
const Dashboard = ({ stats, bookings, villas, users }) => {
  const statCards = [
    {
      label: "Total Users",
      value: stats.totalUsers,
      icon: "fa-users",
      className: "users",
    },
    {
      label: "Total Villas",
      value: stats.totalVillas,
      icon: "fa-home",
      className: "villas",
    },
    {
      label: "Total Bookings",
      value: stats.totalBookings,
      icon: "fa-calendar-check",
      className: "bookings",
    },
    {
      label: "Total Revenue",
      value: `₹${(stats.totalRevenue || 0).toLocaleString()}`,
      icon: "fa-rupee-sign",
      className: "revenue",
    },
  ];

  return (
    <div>
      <div className="page-header">
        <h1>Dashboard Overview</h1>
        <p>Welcome back! Here's what's happening with your villas.</p>
      </div>

      <div className="stats-grid">
        {statCards.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className={`stat-icon ${stat.className}`}>
              <i className={`fas ${stat.icon}`}></i>
            </div>
            <div className="stat-info">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 className="card-title">Recent Bookings</h3>
          {(bookings || []).slice(0, 5).map((booking) => (
            <div
              key={booking._id}
              style={{
                padding: "12px 0",
                borderBottom: "1px solid var(--border-color)",
                display: "flex",
                justifyContent: "space-between",
              }}>
              <div>
                <p style={{ fontWeight: "500" }}>
                  {booking.villa?.title || "Unknown"}
                </p>
                <p style={{ fontSize: "12px", color: "var(--text-secondary)" }}>
                  {booking.user?.name || "Unknown User"}
                </p>
              </div>
              <span className={`status-badge ${booking.status}`}>
                {booking.status}
              </span>
            </div>
          ))}
          {(!bookings || bookings.length === 0) && (
            <p style={{ color: "var(--text-secondary)" }}>No bookings yet</p>
          )}
        </div>

        <div className="card">
          <h3 className="card-title">Villa Overview</h3>
          {(villas || []).slice(0, 5).map((villa) => (
            <div
              key={villa._id}
              style={{
                padding: "12px 0",
                borderBottom: "1px solid var(--border-color)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}>
              <div>
                <p style={{ fontWeight: "500" }}>{villa.title}</p>
                <p style={{ fontSize: "12px", color: "var(--text-secondary)" }}>
                  ₹{villa.price}/night
                </p>
              </div>
              <span
                style={{
                  padding: "4px 10px",
                  borderRadius: "20px",
                  background: villa.isAvailable
                    ? "rgba(16,185,129,0.15)"
                    : "rgba(239,68,68,0.15)",
                  color: villa.isAvailable ? "#10b981" : "#ef4444",
                  fontSize: "12px",
                }}>
                {villa.isAvailable ? "Available" : "Unavailable"}
              </span>
            </div>
          ))}
          {(!villas || villas.length === 0) && (
            <p style={{ color: "var(--text-secondary)" }}>No villas yet</p>
          )}
        </div>
      </div>
    </div>
  );
};

// Amenities list with icons
const AMENITIES_LIST = [
  { icon: "fa-wifi", label: "Free WiFi", category: "interior" },
  { icon: "fa-swimming-pool", label: "Private Pool", category: "outdoor" },
  { icon: "fa-parking", label: "Free Parking", category: "facilities" },
  {
    icon: "fa-air-conditioner",
    label: "Air Conditioning",
    category: "interior",
  },
  { icon: "fa-temperature-high", label: "Heating", category: "interior" },
  {
    icon: "fa-washing-machine",
    label: "Washing Machine",
    category: "interior",
  },
  { icon: "fa-iron", label: "Iron", category: "interior" },
  { icon: "fa-tv", label: "TV", category: "entertainment" },
  { icon: "fa-music", label: "Music System", category: "entertainment" },
  { icon: "fa-gamepad", label: "Indoor Games", category: "entertainment" },
  { icon: "fa-book", label: "Books/Magazines", category: "entertainment" },
  {
    icon: "fa-utensils",
    label: "Fully Equipped Kitchen",
    category: "interior",
  },
  { icon: "fa-blender", label: "Microwave", category: "interior" },
  { icon: "fa-coffee-pot", label: "Coffee Maker", category: "interior" },
  { icon: "fa-toaster", label: "Toaster", category: "interior" },
  { icon: "fa-fridge", label: "Refrigerator", category: "interior" },
  { icon: "fa-fire", label: "Barbeque", category: "outdoor" },
  { icon: "fa-leaf", label: "Garden", category: "outdoor" },
  { icon: "fa-umbrella-beach", label: "Sunbed/Lounger", category: "outdoor" },
  { icon: "fa-table-tennis", label: "Table Tennis", category: "entertainment" },
  { icon: "fa-bicycle", label: "Bicycle", category: "facilities" },
  { icon: "fa-dumbbell", label: "Gym Equipment", category: "facilities" },
  { icon: "fa-concierge-bell", label: "Room Service", category: "facilities" },
  { icon: "fa-user-tie", label: "Host/Manager", category: "facilities" },
  { icon: "fa-paw", label: "Pet Friendly", category: "facilities" },
  { icon: "fa-pills", label: "First Aid Kit", category: "facilities" },
  {
    icon: "fa-fire-extinguisher",
    label: "Fire Extinguisher",
    category: "facilities",
  },
  { icon: "fa-lock", label: "Safe", category: "interior" },
  { icon: "fa-key", label: "Key Card Access", category: "facilities" },
  { icon: "fa-camera", label: "Security Camera", category: "facilities" },
];

// Villa Form Modal Component
const VillaFormModal = ({ villa, onClose, onSave, loading }) => {
  const [formData, setFormData] = useState({
    title: villa?.title || "",
    location: villa?.location || "",
    description: villa?.description || "",
    price: villa?.price || "",
    oldPrice: villa?.oldPrice || "",
    capacity: villa?.capacity || "",
    bedrooms: villa?.bedrooms || "",
    baths: villa?.baths || "",
    isAvailable: villa?.isAvailable !== false,
    featured: villa?.featured || false,
    rating: villa?.rating || 0,
    discount: villa?.discount || "",
    discountType: villa?.discountType || "percentage",
    discountStartDate: villa?.discountStartDate
      ? villa.discountStartDate.split("T")[0]
      : "",
    discountEndDate: villa?.discountEndDate
      ? villa.discountEndDate.split("T")[0]
      : "",
    amenities: villa?.amenities || {
      outdoor: [],
      interior: [],
      facilities: [],
      entertainment: [],
    },
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const toggleAmenity = (amenityLabel, category) => {
    setFormData((prev) => {
      const currentAmenities = prev.amenities[category] || [];
      const newAmenities = currentAmenities.includes(amenityLabel)
        ? currentAmenities.filter((a) => a !== amenityLabel)
        : [...currentAmenities, amenityLabel];
      return {
        ...prev,
        amenities: {
          ...prev.amenities,
          [category]: newAmenities,
        },
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const categories = [
    { key: "outdoor", label: "Outdoor Amenities", icon: "fa-tree" },
    { key: "interior", label: "Interior Amenities", icon: "fa-couch" },
    { key: "facilities", label: "Facilities", icon: "fa-concierge-bell" },
    { key: "entertainment", label: "Entertainment", icon: "fa-gamepad" },
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        style={{ maxWidth: "800px", maxHeight: "90vh", overflow: "auto" }}
        onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{villa ? "Edit Villa" : "Add New Villa"}</h2>
          <button className="modal-close" onClick={onClose}>
            &times;
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-row">
              <div className="form-group">
                <label>Villa Title *</label>
                <input
                  type="text"
                  className="form-control"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Location *</label>
                <input
                  type="text"
                  className="form-control"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                className="form-control"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="3"
                required></textarea>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Price per night (₹) *</label>
                <input
                  type="number"
                  className="form-control"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Old Price (₹)</label>
                <input
                  type="number"
                  className="form-control"
                  name="oldPrice"
                  value={formData.oldPrice}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Discount (%)</label>
                <input
                  type="number"
                  className="form-control"
                  name="discount"
                  value={formData.discount}
                  onChange={handleChange}
                  placeholder="0"
                />
              </div>
              <div className="form-group">
                <label>Discount Type</label>
                <select
                  className="form-control"
                  name="discountType"
                  value={formData.discountType}
                  onChange={handleChange}>
                  <option value="percentage">Percentage</option>
                  <option value="fixed">Fixed Amount</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Discount Start Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="discountStartDate"
                  value={formData.discountStartDate}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Discount End Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="discountEndDate"
                  value={formData.discountEndDate}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Capacity (Guests) *</label>
                <input
                  type="number"
                  className="form-control"
                  name="capacity"
                  value={formData.capacity}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Bedrooms *</label>
                <input
                  type="number"
                  className="form-control"
                  name="bedrooms"
                  value={formData.bedrooms}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Bathrooms *</label>
                <input
                  type="number"
                  className="form-control"
                  name="baths"
                  value={formData.baths}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Rating</label>
                <input
                  type="number"
                  className="form-control"
                  name="rating"
                  value={formData.rating}
                  onChange={handleChange}
                  step="0.1"
                  min="0"
                  max="5"
                />
              </div>
            </div>

            {/* Amenities Section */}
            <div className="form-group" style={{ marginTop: "20px" }}>
              <label
                style={{
                  fontWeight: "600",
                  marginBottom: "15px",
                  display: "block",
                }}>
                <i className="fas fa-check-circle"></i> Select Amenities
              </label>

              {categories.map((cat) => (
                <div key={cat.key} style={{ marginBottom: "20px" }}>
                  <h4
                    style={{
                      fontSize: "14px",
                      marginBottom: "10px",
                      color: "var(--primary)",
                    }}>
                    <i className={`fas ${cat.icon}`}></i> {cat.label}
                  </h4>
                  <div
                    style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {AMENITIES_LIST.filter((a) => a.category === cat.key).map(
                      (amenity) => (
                        <label
                          key={amenity.label}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                            padding: "8px 12px",
                            background: formData.amenities?.[cat.key]?.includes(
                              amenity.label,
                            )
                              ? "var(--primary)"
                              : "var(--bg-secondary)",
                            color: formData.amenities?.[cat.key]?.includes(
                              amenity.label,
                            )
                              ? "white"
                              : "var(--text-primary)",
                            borderRadius: "20px",
                            cursor: "pointer",
                            fontSize: "13px",
                            border: `1px solid ${formData.amenities?.[cat.key]?.includes(amenity.label) ? "var(--primary)" : "var(--border-color)"}`,
                            transition: "all 0.2s",
                          }}>
                          <input
                            type="checkbox"
                            checked={
                              formData.amenities?.[cat.key]?.includes(
                                amenity.label,
                              ) || false
                            }
                            onChange={() =>
                              toggleAmenity(amenity.label, cat.key)
                            }
                            style={{ display: "none" }}
                          />
                          <i
                            className={`fas ${amenity.icon}`}
                            style={{ fontSize: "12px" }}></i>
                          {amenity.label}
                        </label>
                      ),
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="form-row" style={{ marginTop: "15px" }}>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  cursor: "pointer",
                }}>
                <input
                  type="checkbox"
                  name="isAvailable"
                  checked={formData.isAvailable}
                  onChange={handleChange}
                />
                Available for booking
              </label>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  cursor: "pointer",
                }}>
                <input
                  type="checkbox"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleChange}
                />
                Featured villa
              </label>
            </div>
          </div>
          <div className="modal-footer">
            <button
              type="button"
              className="btn"
              style={{ background: "var(--border-color)" }}
              onClick={onClose}>
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}>
              {loading ? "Saving..." : villa ? "Update Villa" : "Add Villa"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Image Manager Modal Component
const ImageManagerModal = ({ villa, onClose, onRefresh }) => {
  const [selectedImages, setSelectedImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files);
    setSelectedImages(files);
  };

  const handleUpload = async () => {
    if (selectedImages.length === 0) return;
    setUploading(true);
    try {
      const token = localStorage.getItem("adminToken");
      const formData = new FormData();
      selectedImages.forEach((file) => formData.append("images", file));

      await axios.post(`/api/admin/villas/${villa._id}/images`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Images uploaded successfully!");
      setSelectedImages([]);
      onRefresh();
    } catch (error) {
      alert("Error uploading images: " + error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (imageId) => {
    if (!confirm("Delete this image?")) return;
    try {
      const token = localStorage.getItem("adminToken");
      await axios.delete(`/api/admin/villas/${villa._id}/images/${imageId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      onRefresh();
    } catch (error) {
      alert("Error deleting image");
    }
  };

  const handleSetPrimary = async (imageId) => {
    try {
      const token = localStorage.getItem("adminToken");
      await axios.put(
        `/api/admin/villas/${villa._id}/images/${imageId}/primary`,
        {},
        { headers: { Authorization: `Bearer ${token}` } },
      );
      onRefresh();
    } catch (error) {
      alert("Error setting primary image");
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        style={{ maxWidth: "600px" }}
        onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Manage Images - {villa.title}</h2>
          <button className="modal-close" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="modal-body">
          <div
            style={{
              marginBottom: "20px",
              padding: "15px",
              background: "rgba(99,102,241,0.1)",
              borderRadius: "8px",
            }}>
            <h4 style={{ marginBottom: "10px" }}>Upload New Images</h4>
            <input
              type="file"
              ref={fileInputRef}
              multiple
              accept="image/*"
              onChange={handleImageSelect}
              style={{ marginBottom: "10px" }}
            />
            {selectedImages.length > 0 && (
              <div style={{ marginTop: "10px" }}>
                <p style={{ fontSize: "13px", marginBottom: "8px" }}>
                  {selectedImages.length} image(s) selected
                </p>
                <button
                  className="btn btn-primary"
                  onClick={handleUpload}
                  disabled={uploading}>
                  {uploading ? "Uploading..." : "Upload Images"}
                </button>
              </div>
            )}
          </div>

          <div>
            <h4 style={{ marginBottom: "10px" }}>
              Existing Images ({villa.images?.length || 0})
            </h4>
            <div className="image-grid">
              {(villa.images || []).map((img, idx) => (
                <div
                  key={img._id || idx}
                  className={`image-item ${img.isPrimary ? "primary" : ""}`}>
                  <img src={img.url} alt={`Villa ${idx + 1}`} />
                  <div className="image-item-actions">
                    {!img.isPrimary && (
                      <button
                        className="set-primary"
                        onClick={() => handleSetPrimary(img._id)}>
                        Primary
                      </button>
                    )}
                    <button
                      className="delete"
                      onClick={() => handleDelete(img._id)}>
                      Delete
                    </button>
                  </div>
                  {img.isPrimary && (
                    <span
                      style={{
                        position: "absolute",
                        top: "5px",
                        left: "5px",
                        background: "var(--primary)",
                        color: "white",
                        padding: "2px 6px",
                        borderRadius: "4px",
                        fontSize: "10px",
                      }}>
                      Primary
                    </span>
                  )}
                </div>
              ))}
            </div>
            {(!villa.images || villa.images.length === 0) && (
              <p
                style={{
                  color: "var(--text-secondary)",
                  textAlign: "center",
                  padding: "20px",
                }}>
                No images uploaded yet
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Villas Component
const Villas = ({ villas, onRefresh }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [showImages, setShowImages] = useState(null);
  const [editingVilla, setEditingVilla] = useState(null);
  const [saving, setSaving] = useState(false);

  const filteredVillas = villas.filter(
    (villa) =>
      villa.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      villa.location.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleSave = async (formData) => {
    setSaving(true);
    try {
      const token = localStorage.getItem("adminToken");
      const data = {
        ...formData,
        price: Number(formData.price),
        oldPrice: Number(formData.oldPrice) || 0,
        capacity: Number(formData.capacity),
        bedrooms: Number(formData.bedrooms),
        baths: Number(formData.baths),
        rating: Number(formData.rating),
        discount: Number(formData.discount) || 0,
        discountStartDate: formData.discountStartDate || null,
        discountEndDate: formData.discountEndDate || null,
      };

      if (editingVilla) {
        await axios.put(`/api/admin/villas/${editingVilla._id}`, data, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.post("/api/admin/villas", data, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }

      setShowForm(false);
      setEditingVilla(null);
      onRefresh();
      alert(editingVilla ? "Villa updated!" : "Villa created!");
    } catch (error) {
      alert("Error: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this villa?")) return;
    try {
      const token = localStorage.getItem("adminToken");
      await axios.delete(`/api/admin/villas/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      onRefresh();
      alert("Villa deleted!");
    } catch (error) {
      alert("Error deleting villa");
    }
  };

  const handleEdit = (villa) => {
    setEditingVilla(villa);
    setShowForm(true);
  };

  return (
    <div>
      <div
        className="page-header"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
        <div>
          <h1>Villas Management</h1>
          <p>Manage your villa properties</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingVilla(null);
            setShowForm(true);
          }}>
          <i className="fas fa-plus"></i> Add Villa
        </button>
      </div>

      <div className="data-card">
        <div className="data-card-header">
          <h2>All Villas ({villas.length})</h2>
          <input
            type="text"
            placeholder="Search villas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-control"
            style={{ width: "250px" }}
          />
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Villa</th>
              <th>Location</th>
              <th>Price</th>
              <th>Capacity</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredVillas.map((villa) => (
              <tr key={villa._id}>
                <td>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                    }}>
                    <img
                      src={
                        villa.images?.[0]?.url || "https://placehold.co/60x40"
                      }
                      alt={villa.title}
                      style={{
                        width: "60px",
                        height: "40px",
                        borderRadius: "6px",
                        objectFit: "cover",
                      }}
                    />
                    <div>
                      <p style={{ fontWeight: "500" }}>{villa.title}</p>
                      <p
                        style={{
                          fontSize: "12px",
                          color: "var(--text-secondary)",
                        }}>
                        {villa.bedrooms} Bed / {villa.baths} Bath
                      </p>
                    </div>
                  </div>
                </td>
                <td>{villa.location}</td>
                <td>
                  <div>
                    <span style={{ fontWeight: "600" }}>
                      ₹{villa.price?.toLocaleString()}
                    </span>
                    {villa.discount > 0 && (
                      <span
                        style={{
                          marginLeft: "8px",
                          background: "var(--danger)",
                          color: "white",
                          padding: "2px 6px",
                          borderRadius: "4px",
                          fontSize: "11px",
                        }}>
                        {villa.discount}% OFF
                      </span>
                    )}
                  </div>
                </td>
                <td>{villa.capacity} Guests</td>
                <td>
                  <span
                    className={`status-badge ${villa.isAvailable ? "confirmed" : "cancelled"}`}>
                    {villa.isAvailable ? "Available" : "Unavailable"}
                  </span>
                </td>
                <td>
                  <div className="action-btns">
                    <button
                      className="action-btn primary"
                      onClick={() => setShowImages(villa)}
                      title="Manage Images">
                      <i className="fas fa-image"></i>
                    </button>
                    <button
                      className="action-btn primary"
                      onClick={() => handleEdit(villa)}
                      title="Edit">
                      <i className="fas fa-edit"></i>
                    </button>
                    <button
                      className="action-btn danger"
                      onClick={() => handleDelete(villa._id)}
                      title="Delete">
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredVillas.length === 0 && (
          <div
            style={{
              padding: "40px",
              textAlign: "center",
              color: "var(--text-secondary)",
            }}>
            No villas found
          </div>
        )}
      </div>

      {showForm && (
        <VillaFormModal
          villa={editingVilla}
          onClose={() => {
            setShowForm(false);
            setEditingVilla(null);
          }}
          onSave={handleSave}
          loading={saving}
        />
      )}

      {showImages && (
        <ImageManagerModal
          villa={showImages}
          onClose={() => setShowImages(null)}
          onRefresh={() => {
            setShowImages(null);
            onRefresh();
          }}
        />
      )}
    </div>
  );
};

// Bookings Component
const Bookings = ({ bookings, onUpdateStatus }) => {
  return (
    <div>
      <div className="page-header">
        <h1>Bookings Management</h1>
        <p>View and manage all bookings</p>
      </div>

      <div className="data-card">
        <div className="data-card-header">
          <h2>All Bookings ({bookings.length})</h2>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Villa</th>
              <th>Guest</th>
              <th>Check-in</th>
              <th>Check-out</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking._id}>
                <td style={{ fontFamily: "monospace", fontSize: "12px" }}>
                  {booking._id.slice(-8)}
                </td>
                <td>{booking.villa?.title || "Unknown"}</td>
                <td>
                  <p>{booking.guestDetails?.name || "N/A"}</p>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "var(--text-secondary)",
                    }}>
                    {booking.guestDetails?.phone || ""}
                  </p>
                </td>
                <td>{new Date(booking.checkIn).toLocaleDateString()}</td>
                <td>{new Date(booking.checkOut).toLocaleDateString()}</td>
                <td>₹{booking.totalPrice?.toLocaleString()}</td>
                <td>
                  <span className={`status-badge ${booking.status}`}>
                    {booking.status}
                  </span>
                </td>
                <td>
                  {booking.status === "pending" && (
                    <div className="action-btns">
                      <button
                        className="action-btn primary"
                        onClick={() =>
                          onUpdateStatus(booking._id, "confirmed")
                        }>
                        <i className="fas fa-check"></i>
                      </button>
                      <button
                        className="action-btn danger"
                        onClick={() =>
                          onUpdateStatus(booking._id, "cancelled")
                        }>
                        <i className="fas fa-times"></i>
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {bookings.length === 0 && (
          <div
            style={{
              padding: "40px",
              textAlign: "center",
              color: "var(--text-secondary)",
            }}>
            No bookings yet
          </div>
        )}
      </div>
    </div>
  );
};

// Users Component
const Users = ({ users, onUpdateRole }) => {
  return (
    <div>
      <div className="page-header">
        <h1>Users Management</h1>
        <p>Manage registered users</p>
      </div>

      <div className="data-card">
        <div className="data-card-header">
          <h2>All Users ({users.length})</h2>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                    }}>
                    <div
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        background:
                          "linear-gradient(135deg, var(--primary), var(--secondary))",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        fontWeight: "600",
                      }}>
                      {user.name?.charAt(0).toUpperCase()}
                    </div>
                    <p style={{ fontWeight: "500" }}>{user.name}</p>
                  </div>
                </td>
                <td>{user.email}</td>
                <td>{user.phone || "N/A"}</td>
                <td>
                  <span className={`status-badge ${user.role}`}>
                    {user.role}
                  </span>
                </td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                <td>
                  {user.role !== "admin" && (
                    <button
                      className="action-btn primary"
                      onClick={() => onUpdateRole(user._id, "admin")}>
                      Make Admin
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Contacts Component
const Contacts = ({ contacts, onDelete }) => {
  return (
    <div>
      <div className="page-header">
        <h1>Contact Messages</h1>
        <p>View and manage messages from the contact form</p>
      </div>

      <div className="data-card">
        <div className="data-card-header">
          <h2>All Messages ({contacts.length})</h2>
        </div>
        {contacts.length === 0 ? (
          <div
            style={{
              padding: "40px",
              textAlign: "center",
              color: "var(--text-secondary)",
            }}>
            No messages yet
          </div>
        ) : (
          <div style={{ display: "grid", gap: "16px", padding: "20px" }}>
            {contacts.map((contact) => (
              <div
                key={contact._id}
                style={{
                  background: "var(--bg-secondary)",
                  borderRadius: "8px",
                  padding: "16px",
                  border: "1px solid var(--border-color)",
                }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "12px",
                  }}>
                  <div>
                    <h3
                      style={{
                        fontSize: "16px",
                        fontWeight: "600",
                        marginBottom: "4px",
                      }}>
                      {contact.name}
                    </h3>
                    <p
                      style={{
                        fontSize: "13px",
                        color: "var(--text-secondary)",
                      }}>
                      {contact.email}
                    </p>
                    {contact.phone && (
                      <p
                        style={{
                          fontSize: "12px",
                          color: "var(--text-secondary)",
                        }}>
                        Phone: {contact.phone}
                      </p>
                    )}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}>
                    <span
                      style={{
                        fontSize: "12px",
                        color: "var(--text-secondary)",
                      }}>
                      {new Date(contact.createdAt).toLocaleDateString()}
                    </span>
                    <button
                      className="action-btn danger"
                      onClick={() => onDelete(contact._id)}
                      title="Delete"
                      style={{ padding: "6px 10px" }}>
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                </div>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-primary)",
                    lineHeight: "1.5",
                  }}>
                  {contact.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Main App Component
function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("dashboard");
  const [adminName, setAdminName] = useState("");

  // Data states
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalVillas: 0,
    totalBookings: 0,
    totalRevenue: 0,
  });
  const [bookings, setBookings] = useState([]);
  const [villas, setVillas] = useState([]);
  const [users, setUsers] = useState([]);
  const [recentBookings, setRecentBookings] = useState([]);
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    const savedName = localStorage.getItem("adminName");
    if (token && savedName) {
      setIsAuthenticated(true);
      setAdminName(savedName);
      fetchData();
    }
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("adminToken");
      const headers = { Authorization: `Bearer ${token}` };

      const [dashboardRes, villasRes, bookingsRes, usersRes, contactsRes] =
        await Promise.all([
          axios.get("/api/admin/dashboard", { headers }),
          axios.get("/api/admin/villas", { headers }),
          axios.get("/api/admin/bookings", { headers }),
          axios.get("/api/admin/users", { headers }),
          axios.get("/api/admin/contacts", { headers }),
        ]);

      setStats(dashboardRes.data.stats);
      setRecentBookings(dashboardRes.data.recentBookings || []);
      setVillas(villasRes.data);
      setBookings(bookingsRes.data);
      setUsers(usersRes.data);
      setContacts(contactsRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
      if (error.response?.status === 401) {
        handleLogout();
      }
    }
  };

  const handleLogin = async (email, password) => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.post("/api/auth/login", { email, password });

      if (response.data.role === "admin") {
        localStorage.setItem("adminToken", response.data.token);
        localStorage.setItem("adminName", response.data.name);
        setAdminName(response.data.name);
        setIsAuthenticated(true);
        fetchData();
      } else {
        setError("Access denied. Admin credentials required.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid credentials. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminName");
    setIsAuthenticated(false);
    setAdminName("");
    setStats({
      totalUsers: 0,
      totalVillas: 0,
      totalBookings: 0,
      totalRevenue: 0,
    });
    setBookings([]);
    setVillas([]);
    setUsers([]);
  };

  const handleUpdateBookingStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("adminToken");
      await axios.put(
        `/api/admin/bookings/${id}`,
        { status },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      fetchData();
    } catch (error) {
      alert("Error updating booking");
    }
  };

  const handleUpdateUserRole = async (id, role) => {
    if (!confirm(`Make this user an admin?`)) return;
    try {
      const token = localStorage.getItem("adminToken");
      await axios.put(
        `/api/admin/users/${id}`,
        { role },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      fetchData();
    } catch (error) {
      alert("Error updating user role");
    }
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} error={error} loading={loading} />;
  }

  return (
    <div className="dashboard-layout">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
        adminName={adminName}
      />
      <main className="main-content">
        {activeTab === "dashboard" && (
          <Dashboard
            stats={{
              ...stats,
              totalUsers: users.length,
              totalVillas: villas.length,
              totalBookings: bookings.length,
            }}
            bookings={recentBookings}
            villas={villas}
            users={users}
          />
        )}
        {activeTab === "villas" && (
          <Villas villas={villas} onRefresh={fetchData} />
        )}
        {activeTab === "bookings" && (
          <Bookings
            bookings={bookings}
            onUpdateStatus={handleUpdateBookingStatus}
          />
        )}
        {activeTab === "users" && (
          <Users users={users} onUpdateRole={handleUpdateUserRole} />
        )}
        {activeTab === "contacts" && (
          <Contacts
            contacts={contacts}
            onDelete={async (id) => {
              try {
                const token = localStorage.getItem("adminToken");
                await axios.delete(`/api/admin/contacts/${id}`, {
                  headers: { Authorization: `Bearer ${token}` },
                });
                fetchData();
                alert("Message deleted!");
              } catch (error) {
                alert("Error deleting message");
              }
            }}
          />
        )}
      </main>
    </div>
  );
}

export default App;
