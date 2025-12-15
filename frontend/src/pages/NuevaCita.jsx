import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import oficinasService from '../services/oficinasService';
import tramitesService from '../services/tramitesService';
import citasService from '../services/citasService';
import './NuevaCita.css';

const NuevaCita = () => {
  const [oficinas, setOficinas] = useState([]);
  const [tramites, setTramites] = useState([]);
  const [formData, setFormData] = useState({
    oficina_id: '',
    tramite_id: '',
    fecha_cita: '',
    hora_cita: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadOficinas();
    loadTramites();
  }, []);

  const loadOficinas = async () => {
    try {
      const data = await oficinasService.getAll();
      setOficinas(data);
    } catch (err) {
      setError('Error al cargar oficinas');
    }
  };

  const loadTramites = async () => {
    try {
      const data = await tramitesService.getAll();
      setTramites(data);
    } catch (err) {
      setError('Error al cargar trámites');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const citaData = {
        ...formData,
        usuario_id: user.usuario_id,
        estado: 'pendiente'
      };
      
      await citasService.create(citaData);
      alert('Cita agendada exitosamente');
      navigate('/mis-citas');
    } catch (err) {
      setError(err.response?.data?.error || 'Error al agendar la cita');
    } finally {
      setLoading(false);
    }
  };

  // Generar opciones de hora (de 8:00 a 17:00)
  const horasDisponibles = [];
  for (let h = 8; h <= 17; h++) {
    for (let m = 0; m < 60; m += 30) {
      const hora = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
      horasDisponibles.push(hora);
    }
  }

  return (
    <div className="nueva-cita-page">
      <div className="page-header">
        <h1>Agendar Nueva Cita</h1>
        <p>Complete el formulario para reservar su turno</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit} className="cita-form">
        <div className="form-section">
          <h3>Información de la Cita</h3>
          
          <div className="form-group">
            <label htmlFor="oficina_id">Oficina *</label>
            <select
              id="oficina_id"
              name="oficina_id"
              value={formData.oficina_id}
              onChange={handleChange}
              required
            >
              <option value="">Seleccione una oficina</option>
              {oficinas.map((oficina) => (
                <option key={oficina.oficina_id} value={oficina.oficina_id}>
                  {oficina.nombre} - {oficina.ciudad}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="tramite_id">Tipo de Trámite *</label>
            <select
              id="tramite_id"
              name="tramite_id"
              value={formData.tramite_id}
              onChange={handleChange}
              required
            >
              <option value="">Seleccione un trámite</option>
              {tramites.map((tramite) => (
                <option key={tramite.tramite_id} value={tramite.tramite_id}>
                  {tramite.nombre} {tramite.precio > 0 ? `- $${tramite.precio}` : '- Gratis'}
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="fecha_cita">Fecha *</label>
              <input
                type="date"
                id="fecha_cita"
                name="fecha_cita"
                value={formData.fecha_cita}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="hora_cita">Hora *</label>
              <select
                id="hora_cita"
                name="hora_cita"
                value={formData.hora_cita}
                onChange={handleChange}
                required
              >
                <option value="">Seleccione una hora</option>
                {horasDisponibles.map((hora) => (
                  <option key={hora} value={hora}>
                    {hora}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {formData.tramite_id && (
          <div className="tramite-info">
            <h4>Información del Trámite</h4>
            {tramites.find(t => t.tramite_id === parseInt(formData.tramite_id)) && (
              <div className="info-card">
                <p><strong>Descripción:</strong> {tramites.find(t => t.tramite_id === parseInt(formData.tramite_id)).descripcion}</p>
                <p><strong>Duración estimada:</strong> {tramites.find(t => t.tramite_id === parseInt(formData.tramite_id)).duracion_estimada}</p>
                <p><strong>Requisitos:</strong> {tramites.find(t => t.tramite_id === parseInt(formData.tramite_id)).requisitos}</p>
              </div>
            )}
          </div>
        )}

        <div className="form-actions">
          <button 
            type="button" 
            className="btn btn-secondary"
            onClick={() => navigate('/dashboard')}
          >
            Cancelar
          </button>
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Agendando...' : 'Agendar Cita'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default NuevaCita;