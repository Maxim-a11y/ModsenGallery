class SessionService {
  static set<T>(key: string, value: T): void {
    sessionStorage.setItem(key, JSON.stringify(value));
  }

  static get<T>(key: string): T | null {
    const data = sessionStorage.getItem(key);

    try {
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  }
}

export default SessionService;
