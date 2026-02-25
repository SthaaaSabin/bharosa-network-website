export class JsonDB {
    private static get baseUrl() {
        if (typeof window !== 'undefined') {
            return "/api/data";
        }
        return (process.env.BACKEND_API_URL || "http://bharosa-backend:8080/api/data").replace(/\/$/, "");
    }

    private static getFilename(filename: string): string {
        return filename.endsWith('.json') ? filename : `${filename}.json`;
    }

    static async read<T>(filename: string, defaultValue: T, token?: string): Promise<T> {
        const url = `${this.baseUrl}/${this.getFilename(filename)}`;
        try {
            const headers: Record<string, string> = {};
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }

            const response = await fetch(url, {
                cache: 'no-store',
                headers: headers
            });
            if (!response.ok) {
                if (response.status === 404) return defaultValue;
                console.error(`Backend error: ${response.status} ${response.statusText} at ${url}`);
                return defaultValue;
            }
            const data = await response.json();
            return (data && Object.keys(data).length > 0) ? data as T : defaultValue;
        } catch (error) {
            console.error(`Error reading ${filename} from ${url}:`, error);
            return defaultValue;
        }
    }

    static async write<T>(filename: string, data: T, token?: string): Promise<void> {
        const url = `${this.baseUrl}/${this.getFilename(filename)}`;
        try {
            const headers: Record<string, string> = {
                'Content-Type': 'application/json'
            };
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }

            const response = await fetch(url, {
                method: 'POST',
                headers: headers,
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                throw new Error(`Failed to write data: ${response.statusText}`);
            }
        } catch (error) {
            console.error(`Error writing ${filename} to ${url}:`, error);
            throw new Error(`Failed to save data to ${filename}`);
        }
    }

    static async update<T>(filename: string, defaultValue: T, updater: (data: T) => T | Promise<T>): Promise<T> {
        const currentData = await this.read<T>(filename, defaultValue);
        const newData = await updater(currentData);
        await this.write(filename, newData);
        return newData;
    }
}
