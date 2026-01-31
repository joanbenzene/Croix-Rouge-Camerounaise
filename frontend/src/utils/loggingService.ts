// Service de logging pour l'application CRC
export interface LogEntry {
  id: string;
  action: string;
  description: string;
  user: string;
  userId?: string;
  userRole?: string;
  timestamp: string;
  ip?: string;
  userAgent?: string;
  type: 'auth' | 'create' | 'update' | 'delete' | 'view' | 'export' | 'system' | 'error';
  entityType?: string;
  entityId?: string;
  oldValue?: any;
  newValue?: any;
  metadata?: Record<string, any>;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

class LoggingService {
  private logs: LogEntry[] = [];
  private maxLogs = 1000; // Limite pour éviter la surcharge mémoire

  constructor() {
    // Charger les logs depuis le localStorage au démarrage
    this.loadFromStorage();
  }

  // Générer un ID unique pour chaque log
  private generateId(): string {
    return `log_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // Obtenir l'adresse IP (simulée pour la démo)
  private async getClientIP(): Promise<string> {
    // En production, ceci devrait appeler une API pour obtenir l'IP réelle
    return new Promise((resolve) => {
      // Simulation d'une IP
      const mockIPs = ['192.168.1.1', '192.168.1.2', '192.168.1.3', '10.0.0.1', '172.16.0.1'];
      resolve(mockIPs[Math.floor(Math.random() * mockIPs.length)]);
    });
  }

  // Obtenir les informations de l'utilisateur actuel
  private getCurrentUser(): { id: string; name: string; role: string } {
    // En production, ceci devrait venir du système d'authentification
    const user = localStorage.getItem('currentUser');
    if (user) {
      return JSON.parse(user);
    }
    return { id: 'system', name: 'Système', role: 'system' };
  }

  // Logger une action
  async log(
    action: string,
    description: string,
    type: LogEntry['type'],
    entityType?: string,
    entityId?: string,
    oldValue?: any,
    newValue?: any,
    metadata?: Record<string, any>,
    severity: LogEntry['severity'] = 'low'
  ): Promise<void> {
    try {
      const user = this.getCurrentUser();
      const ip = await this.getClientIP();

      const logEntry: LogEntry = {
        id: this.generateId(),
        action,
        description,
        user: user.name,
        userId: user.id,
        userRole: user.role,
        timestamp: new Date().toISOString(),
        ip,
        userAgent: navigator.userAgent,
        type,
        entityType,
        entityId,
        oldValue,
        newValue,
        metadata,
        severity
      };

      // Ajouter le log au début du tableau (logs les plus récents en premier)
      this.logs.unshift(logEntry);

      // Limiter le nombre de logs
      if (this.logs.length > this.maxLogs) {
        this.logs = this.logs.slice(0, this.maxLogs);
      }

      // Sauvegarder dans le localStorage
      this.saveToStorage();

      // En production, envoyer aussi au serveur
      console.log('Log enregistré:', logEntry);

    } catch (error) {
      console.error('Erreur lors du logging:', error);
    }
  }

  // Obtenir tous les logs
  getLogs(): LogEntry[] {
    return [...this.logs];
  }

  // Filtrer les logs
  getFilteredLogs(filters?: {
    type?: LogEntry['type'];
    user?: string;
    entityType?: string;
    severity?: LogEntry['severity'];
    dateFrom?: string;
    dateTo?: string;
  }): LogEntry[] {
    let filtered = [...this.logs];

    if (filters) {
      if (filters.type) {
        filtered = filtered.filter(log => log.type === filters.type);
      }
      if (filters.user) {
        filtered = filtered.filter(log => log.user.toLowerCase().includes(filters.user!.toLowerCase()));
      }
      if (filters.entityType) {
        filtered = filtered.filter(log => log.entityType === filters.entityType);
      }
      if (filters.severity) {
        filtered = filtered.filter(log => log.severity === filters.severity);
      }
      if (filters.dateFrom) {
        filtered = filtered.filter(log => log.timestamp >= filters.dateFrom!);
      }
      if (filters.dateTo) {
        filtered = filtered.filter(log => log.timestamp <= filters.dateTo!);
      }
    }

    return filtered;
  }

  // Sauvegarder dans localStorage
  private saveToStorage(): void {
    try {
      localStorage.setItem('crc_logs', JSON.stringify(this.logs));
    } catch (error) {
      console.error('Erreur lors de la sauvegarde des logs:', error);
    }
  }

  // Charger depuis localStorage
  private loadFromStorage(): void {
    try {
      const stored = localStorage.getItem('crc_logs');
      if (stored) {
        this.logs = JSON.parse(stored);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des logs:', error);
    }
  }

  // Vider les logs
  clearLogs(): void {
    this.logs = [];
    this.saveToStorage();
  }

  // Statistiques des logs
  getStats(): {
    total: number;
    byType: Record<LogEntry['type'], number>;
    bySeverity: Record<LogEntry['severity'], number>;
    recentActivity: LogEntry[];
  } {
    const byType: Record<LogEntry['type'], number> = {
      auth: 0, create: 0, update: 0, delete: 0, view: 0, export: 0, system: 0, error: 0
    };

    const bySeverity: Record<LogEntry['severity'], number> = {
      low: 0, medium: 0, high: 0, critical: 0
    };

    this.logs.forEach(log => {
      byType[log.type]++;
      bySeverity[log.severity]++;
    });

    return {
      total: this.logs.length,
      byType,
      bySeverity,
      recentActivity: this.logs.slice(0, 10)
    };
  }
}

// Instance globale du service de logging
export const loggingService = new LoggingService();

// Hook React pour utiliser le logging facilement
export const useLogging = () => {
  const logAction = (
    action: string,
    description: string,
    type: LogEntry['type'],
    entityType?: string,
    entityId?: string,
    oldValue?: any,
    newValue?: any,
    metadata?: Record<string, any>,
    severity: LogEntry['severity'] = 'low'
  ) => {
    loggingService.log(action, description, type, entityType, entityId, oldValue, newValue, metadata, severity);
  };

  return { logAction };
};