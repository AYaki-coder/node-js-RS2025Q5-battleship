import { WebSocket } from 'ws';
import { ServerError } from './server-Error';

export class ConnectionStorage {
    private readonly connectionList = new Map<string, WebSocket>();

    public add(index: string, ws: WebSocket): void {
        this.connectionList.set(index, ws);
    }

    public get(playerId: string): WebSocket | undefined {
        return this.connectionList.get(playerId);
    }

    public getAll(): WebSocket[] {
        return Array.from(this.connectionList.values());
    }

    public syncConnection(index: string): void {
        if (this.connectionList.has(index)) {
            const firstConnection = this.connectionList.get(index);
            firstConnection?.close();
        }
    }

    public getPlayerIdBySocket(ws: WebSocket): string {
        let id: string | null = null;

        this.connectionList.forEach((wsConnection, userId) => {
            if (wsConnection === ws) {
                id = userId;
            }
        });

        if (!id) {
            throw new ServerError('[getPlayerIdBySocket]: id not found');
        }

        return id;
    }
}

export const myStorage = new ConnectionStorage();
