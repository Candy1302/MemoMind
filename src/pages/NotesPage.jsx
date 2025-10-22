import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import { notesData } from '../data/dummyData';
import { formatRelativeTime } from '../utils/helpers';

/**
 * NotesPage - Notes listing and management
 * Maps to the notes listing design with cards showing name and date
 */
const NotesPage = () => {
  const [notes, setNotes] = useState(notesData);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteNote = (noteId) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      setNotes(prev => prev.filter(note => note.id !== noteId));
    }
  };

  const handleCreateNote = () => {
    // TODO: Implement create note functionality
    console.log('Create new note');
  };

  return (
    <div className="h-100">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Notes</h2>
        <Button
          variant="primary"
          icon="plus"
          onClick={handleCreateNote}
        >
          New Note
        </Button>
      </div>

      {/* Search Bar */}
      <div className="mb-4">
        <div className="input-group">
          <span className="input-group-text">
            <i className="fas fa-search"></i>
          </span>
          <input
            type="text"
            className="form-control"
            placeholder="Search notes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Notes Grid */}
      <div className="row g-3">
        {filteredNotes.length > 0 ? (
          filteredNotes.map((note) => (
            <div key={note.id} className="col-md-6 col-lg-4">
              <Card
                className="h-100"
                onClick={() => console.log('Open note:', note.id)}
              >
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <h6 className="card-title mb-0">{note.title}</h6>
                  <div className="dropdown">
                    <button
                      className="btn btn-link btn-sm p-0"
                      type="button"
                      data-bs-toggle="dropdown"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <i className="fas fa-ellipsis-v"></i>
                    </button>
                    <ul className="dropdown-menu">
                      <li>
                        <button
                          className="dropdown-item"
                          onClick={(e) => {
                            e.stopPropagation();
                            console.log('Edit note:', note.id);
                          }}
                        >
                          <i className="fas fa-edit me-2"></i>
                          Edit
                        </button>
                      </li>
                      <li>
                        <button
                          className="dropdown-item text-danger"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteNote(note.id);
                          }}
                        >
                          <i className="fas fa-trash me-2"></i>
                          Delete
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
                
                <p className="card-text text-muted small mb-3">
                  {note.content.substring(0, 100)}...
                </p>
                
                <div className="d-flex justify-content-between align-items-center">
                  <small className="text-muted">
                    {formatRelativeTime(note.updatedAt)}
                  </small>
                  <div className="d-flex gap-1">
                    {note.tags.slice(0, 2).map((tag, index) => (
                      <span
                        key={index}
                        className="badge bg-light text-dark"
                        style={{ fontSize: '0.7rem' }}
                      >
                        {tag}
                      </span>
                    ))}
                    {note.tags.length > 2 && (
                      <span
                        className="badge bg-light text-dark"
                        style={{ fontSize: '0.7rem' }}
                      >
                        +{note.tags.length - 2}
                      </span>
                    )}
                  </div>
                </div>
              </Card>
            </div>
          ))
        ) : (
          <div className="col-12">
            <Card className="text-center py-5">
              <i className="fas fa-file-text fa-3x text-muted mb-3"></i>
              <h4 className="text-muted mb-3">No notes found</h4>
              <p className="text-muted mb-4">
                {searchTerm ? 'No notes match your search criteria.' : 'You haven\'t created any notes yet.'}
              </p>
              {!searchTerm && (
                <Button
                  variant="primary"
                  onClick={handleCreateNote}
                >
                  Create Your First Note
                </Button>
              )}
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotesPage;
