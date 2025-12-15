import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import citasService from '../services/citasService';
import './Dashboard.css';

const Dashboard = () => {
  const [citas, setCitas] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pendientes: 0,
    confirmadas: 0,
    proxima: null
  });
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const data = await citasService.getPorUsuario(user.usuario_id);
      setCitas(data);
      
      // Calcular estadísticas
      const pendientes = data.filter(c => c.estado === 'pendiente').length;
      const confirmadas = data.filter(c => c.estado === 'confirmada').length;
      
      // Encontrar próxima cita
      const citasFuturas = data
        .filter(c => new Date(c.fecha_cita) >= new Date() && c.estado !== 'cancelada')
        .sort((a, b) => new Date(a.fecha_cita) - new Date(b.fecha_cita));
      
      setStats({
        total: data.length,
        pendientes,
        confirmadas,
        proxima: citasFuturas[0] || null
      });
    } catch (err) {
      console.error('Error al cargar datos:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Cargando...</div>;
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Bienvenido, {user.nombre} {user.apellido}</h1>
        <p>Panel de control de tus trámites</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">📋</div>
          <div className="stat-info">
            <h3>{stats.total}</h3>
            <p>Total de Citas</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon yellow">⏳</div>
          <div className="stat-info">
            <h3>{stats.pendientes}</h3>
            <p>Pendientes</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">✓</div>
          <div className="stat-info">
            <h3>{stats.confirmadas}</h3>
            <p>Confirmadas</p>
          </div>
        </div>
      </div>

      {stats.proxima && (
        <div className="proxima-cita">
          <h2>Próxima Cita</h2>
          <div className="cita-destacada">
            <div className="cita-fecha">
              <div className="dia">
                {new Date(stats.proxima.fecha_cita).getDate()}
              </div>
              <div className="mes">
                {new Date(stats.proxima.fecha_cita).toLocaleDateString('es-AR', { month: 'short' })}
              </div>
            </div>
            <div className="cita-info">
              <h3>{stats.proxima.tramite_nombre}</h3>
              <p>📍 {stats.proxima.oficina_nombre}</p>
              <p>🕐 {stats.proxima.hora_cita}</p>
            </div>
          </div>
        </div>
      )}

      <div className="quick-actions">
        <h2>Acciones Rápidas</h2>
        <div className="actions-grid">
          <Link to="/nueva-cita" className="action-card">
            <div className="action-icon">➕</div>
            <h3>Nueva Cita</h3>
            <p>Agenda un nuevo turno</p>
          </Link>

          <Link to="/mis-citas" className="action-card">
            <div className="action-icon">📅</div>
            <h3>Mis Citas</h3>
            <p>Ver todas mis citas</p>
          </Link>

          <Link to="/oficinas" className="action-card">
            <div className="action-icon">🏢</div>
            <h3>Oficinas</h3>
            <p>Explorar oficinas</p>
          </Link>
        </div>
      </div>

      {citas.length > 0 && (
        <div className="citas-recientes">
          <h2>Citas Recientes</h2>
          <div className="citas-list">
            {citas.slice(0, 3).map((cita) => (
              <div key={cita.cita_id} className="cita-item">
                <div className="cita-left">
                  <h4>{cita.tramite_nombre}</h4>
                  <p>{cita.oficina_nombre}</p>
                </div>
                <div className="cita-right">
                  <span className="cita-date">
                    {new Date(cita.fecha_cita).toLocaleDateString('es-AR')}
                  </span>
                  <span className={`badge badge-${cita.estado === 'confirmada' ? 'success' : 'warning'}`}>
                    {cita.estado}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;