// Only the test harness supplies this temporary database.
import 'server-only';
type Trail={id:string;revision:number;name:string;miles:number};
const {DatabaseSync}=(process as any).getBuiltinModule('node:sqlite');
export const db:{prepare(sql:string):{all():Trail[];get(...values:unknown[]):Trail|undefined}}=
  new DatabaseSync(process.env.TEST_TRAILS_DB);
