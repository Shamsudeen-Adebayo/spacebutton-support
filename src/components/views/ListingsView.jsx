import { useState } from 'react';
import { Search, Check, AlertTriangle, Eye, RefreshCw } from 'lucide-react';

export default function ListingsView({ listings: initialListings }) {
  const [listings, setListings] = useState(initialListings);
  const [search, setSearch] = useState('');
  const [selectedListing, setSelectedListing] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  const handleUpdateStatus = (id, status) => {
    setListings((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status } : l))
    );
  };

  const filteredListings = listings.filter(
    (l) =>
      l.title.toLowerCase().includes(search.toLowerCase()) ||
      l.location.toLowerCase().includes(search.toLowerCase()) ||
      l.owner.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="view-container list-view">
      <div className="view-header-row">
        <div className="search-wrapper">
          <Search size={15} className="search-icon" />
          <input
            type="text"
            placeholder="Search listings by title, location, or landlord..."
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="table-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Property Details</th>
              <th>Location</th>
              <th>Rent (Price)</th>
              <th>Landlord</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredListings.length === 0 ? (
              <tr>
                <td colSpan="6" className="table-empty-row">
                  No listings found matching your search.
                </td>
              </tr>
            ) : (
              filteredListings.map((lst) => (
                <tr key={lst.id}>
                  <td>
                    <div className="property-cell-info">
                      <span className="property-title-text">{lst.title}</span>
                      <span className="property-meta-sub">{lst.id} · {lst.views} views</span>
                    </div>
                  </td>
                  <td>{lst.location}</td>
                  <td><strong style={{ color: 'var(--text-accent)' }}>{lst.price}</strong></td>
                  <td>{lst.owner}</td>
                  <td>
                    <span className={`status-badge status-${lst.status}`}>
                      {lst.status.toUpperCase()}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div className="actions-button-group">
                      <button
                        className="btn btn-small"
                        onClick={() => { setSelectedListing(lst); setActiveImage(0); }}
                        title="View Listing Details"
                      >
                        <Eye size={12} /> View
                      </button>
                      {lst.status === 'pending' && (
                        <button
                          className="btn btn-small btn-approve-listing"
                          onClick={() => handleUpdateStatus(lst.id, 'active')}
                          title="Approve Listing"
                        >
                          <Check size={12} /> Approve
                        </button>
                      )}
                      {lst.status !== 'flagged' ? (
                        <button
                          className="btn btn-small btn-flag-listing"
                          onClick={() => handleUpdateStatus(lst.id, 'flagged')}
                          title="Flag Listing"
                        >
                          <AlertTriangle size={12} /> Flag
                        </button>
                      ) : (
                        <button
                          className="btn btn-small btn-unflag-listing"
                          onClick={() => handleUpdateStatus(lst.id, 'active')}
                          title="Restore Listing"
                        >
                          <RefreshCw size={12} /> Restore
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Listing Details Modal */}
      {selectedListing && (
        <div className="lightbox-overlay" onClick={() => setSelectedListing(null)}>
          <div className="lightbox-content listing-details-modal" onClick={(e) => e.stopPropagation()} style={{ backgroundColor: 'var(--bg-card)', padding: '24px', borderRadius: '12px', minWidth: '600px', maxWidth: '800px', maxHeight: '90vh', overflowY: 'auto', textAlign: 'left' }}>
            <button className="btn btn-close-lightbox" onClick={() => setSelectedListing(null)}>Close</button>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <h2 style={{ marginBottom: '8px' }}>{selectedListing.title}</h2>
                <p style={{ color: 'var(--text-muted)' }}>{selectedListing.location}</p>
              </div>
              <span className={`status-badge status-${selectedListing.status}`}>{selectedListing.status.toUpperCase()}</span>
            </div>
            
            {selectedListing.images && selectedListing.images.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <img src={selectedListing.images[activeImage] || selectedListing.images[0]} alt="Property Main" style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '8px', marginBottom: '8px', transition: 'all 0.3s' }} />
                {selectedListing.images.length > 1 && (
                  <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '8px' }}>
                    {selectedListing.images.map((img, idx) => (
                      <img 
                        key={idx} 
                        src={img} 
                        alt={`Thumbnail ${idx + 1}`} 
                        onClick={() => setActiveImage(idx)}
                        style={{ 
                          width: '100px', height: '70px', objectFit: 'cover', borderRadius: '6px', flexShrink: 0, 
                          cursor: 'pointer', border: activeImage === idx ? '2px solid var(--text-accent)' : '2px solid transparent',
                          opacity: activeImage === idx ? 1 : 0.6, transition: 'all 0.2s'
                        }} 
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
              <div>
                <h4 style={{ marginBottom: '8px', color: 'var(--text-primary)' }}>Price</h4>
                <p style={{ fontSize: '18px', fontWeight: 'bold', color: 'var(--text-accent)' }}>{selectedListing.price}</p>
              </div>
              <div>
                <h4 style={{ marginBottom: '8px', color: 'var(--text-primary)' }}>Landlord</h4>
                <p style={{ color: 'var(--text-primary)' }}>{selectedListing.owner}</p>
              </div>
            </div>

            {selectedListing.description && (
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ marginBottom: '8px', color: 'var(--text-primary)' }}>Description</h4>
                <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{selectedListing.description}</p>
              </div>
            )}

            {selectedListing.amenities && (
              <div>
                <h4 style={{ marginBottom: '8px', color: 'var(--text-primary)' }}>Amenities</h4>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {selectedListing.amenities.map(amenity => (
                    <span key={amenity} style={{ padding: '6px 12px', backgroundColor: 'var(--hover-bg)', borderRadius: '20px', fontSize: '12px', color: 'var(--text-primary)' }}>{amenity}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
