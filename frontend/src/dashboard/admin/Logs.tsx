import { useState, useEffect } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Badge from '../../components/Badge';
import { Activity, Search, Filter, Download, Trash2, AlertTriangle, Info, CheckCircle, XCircle, Eye, RefreshCw } from 'lucide-react';
import { loggingService, type LogEntry, useLogging } from '../../utils/loggingService';
import { formatDateCourt } from '../../utils/helpers';

const Logs = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [filteredLogs, setFilteredLogs] = useState<LogEntry[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<LogEntry['type'] | 'all'>('all');
  const [severityFilter, setSeverityFilter] = useState<LogEntry['severity'] | 'all'>('all');
  const [userFilter, setUserFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [stats, setStats] = useState(loggingService.getStats());

  const { logAction } = useLogging();

  useEffect(() => {
    // Charger les logs au montage du composant
    loadLogs();

    // Logger la consultation des logs
    logAction(
      'Consultation des logs',
      'L\'utilisateur a consulté la page des logs système',
      'view',
      'logs',
      undefined,
      undefined,
      undefined,
      { page: 'logs' }
    );
  }, []);

  const loadLogs = () => {
    const allLogs = loggingService.getLogs();
    setLogs(allLogs);
    setStats(loggingService.getStats());
  };

  useEffect(() => {
    // Appliquer les filtres
    let filtered = logs;

    if (searchTerm) {
      filtered = filtered.filter(log =>
        log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.user.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (typeFilter !== 'all') {
      filtered = filtered.filter(log => log.type === typeFilter);
    }

    if (severityFilter !== 'all') {
      filtered = filtered.filter(log => log.severity === severityFilter);
    }

    if (userFilter) {
      filtered = filtered.filter(log => log.user.toLowerCase().includes(userFilter.toLowerCase()));
    }

    if (dateFrom) {
      filtered = filtered.filter(log => log.timestamp >= dateFrom);
    }

    if (dateTo) {
      filtered = filtered.filter(log => log.timestamp <= dateTo + 'T23:59:59');
    }

    setFilteredLogs(filtered);
  }, [logs, searchTerm, typeFilter, severityFilter, userFilter, dateFrom, dateTo]);

  const getTypeIcon = (type: LogEntry['type']) => {
    switch (type) {
      case 'auth': return '🔐';
      case 'create': return '➕';
      case 'update': return '✏️';
      case 'delete': return '🗑️';
      case 'view': return '👁️';
      case 'export': return '📤';
      case 'system': return '⚙️';
      case 'error': return '❌';
      default: return '📝';
    }
  };

  const getSeverityIcon = (severity: LogEntry['severity']) => {
    switch (severity) {
      case 'low': return <Info className="w-4 h-4 text-blue-500" />;
      case 'medium': return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case 'high': return <XCircle className="w-4 h-4 text-orange-500" />;
      case 'critical': return <XCircle className="w-4 h-4 text-red-500" />;
    }
  };

  const getSeverityColor = (severity: LogEntry['severity']) => {
    switch (severity) {
      case 'low': return 'text-blue-600 bg-blue-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      case 'high': return 'text-orange-600 bg-orange-50';
      case 'critical': return 'text-red-600 bg-red-50';
    }
  };

  const exportLogs = () => {
    const csvContent = [
      ['Date', 'Utilisateur', 'Action', 'Description', 'Type', 'Sévérité', 'IP', 'Entité'].join(','),
      ...filteredLogs.map(log => [
        log.timestamp,
        log.user,
        log.action,
        `"${log.description}"`,
        log.type,
        log.severity,
        log.ip || '',
        log.entityType || ''
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `logs_crc_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);

    logAction(
      'Export des logs',
      `Export de ${filteredLogs.length} logs au format CSV`,
      'export',
      'logs',
      undefined,
      undefined,
      undefined,
      { format: 'csv', count: filteredLogs.length }
    );
  };

  const clearAllLogs = () => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer tous les logs ? Cette action est irréversible.')) {
      loggingService.clearLogs();
      loadLogs();
      setFilteredLogs([]);

      logAction(
        'Suppression de tous les logs',
        'Tous les logs système ont été supprimés',
        'delete',
        'logs',
        undefined,
        undefined,
        undefined,
        { action: 'clear_all' },
        'high'
      );
    }
  };

  return (
    <DashboardLayout role="admin" userName="Admin Principal">
      <div className="space-y-6">
        {/* En-tête */}
        <div className="flex justify-between items-center">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Logs Système
              </h1>
            </div>
            <p className="text-gray-600">Historique complet des activités sur la plateforme</p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={loadLogs}
              className="flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Actualiser
            </Button>
            <Button
              variant="secondary"
              onClick={exportLogs}
              className="flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Exporter
            </Button>
            <Button
              variant="danger"
              onClick={clearAllLogs}
              className="flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Vider logs
            </Button>
          </div>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium">Total logs</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
              <Activity className="w-8 h-8 text-blue-200" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm font-medium">Actions réussies</p>
                <p className="text-2xl font-bold">{stats.byType.create + stats.byType.update + stats.byType.view}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-200" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white border-0 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100 text-sm font-medium">Erreurs</p>
                <p className="text-2xl font-bold">{stats.byType.error}</p>
              </div>
              <XCircle className="w-8 h-8 text-red-200" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white border-0 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-100 text-sm font-medium">Actions sensibles</p>
                <p className="text-2xl font-bold">{stats.bySeverity.high + stats.bySeverity.critical}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-yellow-200" />
            </div>
          </Card>
        </div>

        {/* Filtres */}
        <Card className="border-0 shadow-lg">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Rechercher dans les logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={<Search className="w-5 h-5 text-gray-400" />}
              />
            </div>
            <Button
              variant="secondary"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2"
            >
              <Filter className="w-4 h-4" />
              Filtres {showFilters ? '▼' : '▶'}
            </Button>
          </div>

          {showFilters && (
            <div className="mt-4 pt-4 border-t grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value as LogEntry['type'] | 'all')}
                  className="w-full h-10 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  aria-label="Filtrer par type d'action"
                >
                  <option value="all">Tous types</option>
                  <option value="auth">Authentification</option>
                  <option value="create">Création</option>
                  <option value="update">Modification</option>
                  <option value="delete">Suppression</option>
                  <option value="view">Consultation</option>
                  <option value="export">Export</option>
                  <option value="system">Système</option>
                  <option value="error">Erreur</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sévérité</label>
                <select
                  value={severityFilter}
                  onChange={(e) => setSeverityFilter(e.target.value as LogEntry['severity'] | 'all')}
                  className="w-full h-10 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  aria-label="Filtrer par sévérité"
                >
                  <option value="all">Toutes sévérités</option>
                  <option value="low">Faible</option>
                  <option value="medium">Moyenne</option>
                  <option value="high">Élevée</option>
                  <option value="critical">Critique</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Utilisateur</label>
                <Input
                  type="text"
                  placeholder="Nom utilisateur"
                  value={userFilter}
                  onChange={(e) => setUserFilter(e.target.value)}
                  className="h-10"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date début</label>
                <Input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="h-10"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date fin</label>
                <Input
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="h-10"
                />
              </div>

              <div className="flex items-end">
                <Button
                  variant="secondary"
                  onClick={() => {
                    setSearchTerm('');
                    setTypeFilter('all');
                    setSeverityFilter('all');
                    setUserFilter('');
                    setDateFrom('');
                    setDateTo('');
                  }}
                  className="w-full h-10"
                >
                  Réinitialiser
                </Button>
              </div>
            </div>
          )}
        </Card>

        {/* Tableau des logs */}
        <Card className="overflow-hidden shadow-xl border-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">Action</th>
                  <th className="px-6 py-4 text-left font-semibold">Utilisateur</th>
                  <th className="px-6 py-4 text-left font-semibold">Type</th>
                  <th className="px-6 py-4 text-left font-semibold">Sévérité</th>
                  <th className="px-6 py-4 text-left font-semibold">Date/Heure</th>
                  <th className="px-6 py-4 text-left font-semibold">IP</th>
                  <th className="px-6 py-4 text-left font-semibold">Détails</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className="text-lg">{getTypeIcon(log.type)}</span>
                        <div>
                          <div className="font-semibold text-gray-900">{log.action}</div>
                          <div className="text-sm text-gray-600 max-w-xs truncate">{log.description}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium text-gray-900">{log.user}</div>
                        {log.userRole && (
                        <Badge variant="default" className="text-xs mt-1">
                            {log.userRole}
                          </Badge>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant={
                          log.type === 'create' ? 'success' :
                          log.type === 'update' ? 'info' :
                          log.type === 'delete' ? 'danger' :
                          log.type === 'error' ? 'danger' :
                          'default'
                        }
                        className="capitalize"
                      >
                        {log.type}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(log.severity)}`}>
                        {getSeverityIcon(log.severity)}
                        <span className="capitalize">{log.severity}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600 font-mono text-sm">
                      {formatDateCourt(log.timestamp)}
                    </td>
                    <td className="px-6 py-4 text-gray-600 font-mono text-sm">
                      {log.ip || 'N/A'}
                    </td>
                    <td className="px-6 py-4">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          // Afficher les détails du log (pourrait ouvrir un modal)
                          alert(`Détails du log:\n\n${JSON.stringify(log, null, 2)}`);
                        }}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredLogs.length === 0 && (
            <div className="text-center py-12">
              <Activity className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun log trouvé</h3>
              <p className="text-gray-500">
                {logs.length === 0 ? 'Aucune activité enregistrée.' : 'Aucun log ne correspond aux filtres appliqués.'}
              </p>
            </div>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Logs;
