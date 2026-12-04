// Minimal type stubs so `tsc --noEmit` can type-check our source code
// without the npm registry. These are NOT shipped — they only live in the
// sandbox build check. Real packages provide the real types in production.

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }

  interface ImportMeta {
    env: Record<string, string>;
  }
}

declare module 'react' {
  export type ReactNode = any;
  export type FC<P = {}> = (props: P) => ReactNode;
  export type ReactElement = any;
  export type CSSProperties = Record<string, string | number>;
  export type ChangeEvent<T = any> = { target: T; preventDefault(): void };
  export type FormEvent<T = any> = { target: T; preventDefault(): void };
  export type MouseEvent<T = any> = { target: T; preventDefault(): void };
  export type ReactNodeLike = any;
  export function useState<S>(initial: S | (() => S)): [S, (v: S | ((p: S) => S)) => void];
  export function useEffect(fn: () => void | (() => void), deps?: any[]): void;
  export function useMemo<T>(fn: () => T, deps: any[]): T;
  export function useCallback<T extends (...args: any[]) => any>(fn: T, deps: any[]): T;
  export function useContext<T>(ctx: Context<T>): T;
  export function useRef<T>(initial: T): { current: T };
  export function createContext<T>(def: T): Context<T>;
  export interface Context<T> { Provider: FC<{ value: T; children?: ReactNode }>; }
  export function StrictMode(props: { children?: ReactNode }): ReactNode;
  export function createElement(...args: any[]): ReactNode;
  export default ReactNamespace;
  export namespace ReactNamespace {
    export function useState<S>(initial: S | (() => S)): [S, (v: S | ((p: S) => S)) => void];
  }
}

declare module 'react-dom/client' {
  export function createRoot(el: HTMLElement | DocumentFragment): { render(node: ReactNode): void };
}

declare module 'react-router-dom' {
  export type ReactNode = any;
  export function BrowserRouter(props: { basename?: string; children?: ReactNode }): ReactNode;
  export function Routes(props: { children?: ReactNode }): ReactNode;
  export function Route(props: any): ReactNode;
  export function Link(props: any): ReactNode;
  export function Outlet(props?: any): ReactNode;
  export function useLocation(): { pathname: string; search: string; hash: string; state: any };
  export function useNavigate(): (to: string, opts?: any) => void;
  export function useParams(): Record<string, string | undefined>;
}

declare module 'react-helmet-async' {
  export function Helmet(props: any): ReactNode;
  export function HelmetProvider(props: any): ReactNode;
}

declare module 'lucide-react' {
  export const Calculator: any;
  export const Briefcase: any;
  export const GraduationCap: any;
  export const Scale: any;
  export const Menu: any;
  export const X: any;
  export const Sun: any;
  export const Moon: any;
  export const ChevronDown: any;
  export const ChevronRight: any;
  export const ChevronUp: any;
  export const ArrowRight: any;
  export const ArrowLeft: any;
  export const ArrowUpRight: any;
  export const Home: any;
  export const Search: any;
  export const Info: any;
  export const Download: any;
  export const Copy: any;
  export const CheckCircle: any;
  export const AlertTriangle: any;
  export const AlertCircle: any;
  export const FileText: any;
  export const Shield: any;
  export const Eye: any;
  export const Zap: any;
  export const Award: any;
  export const Lightbulb: any;
  export const Target: any;
  export const BookOpen: any;
  export const Users: any;
  export const Code: any;
  export const Code2: any;
  export const Brain: any;
  export const Heart: any;
  export const Clock: any;
  export const TrendingUp: any;
  export const Percent: any;
  export const ArrowUp: any;
  export const ArrowDown: any;
  export const Minus: any;
  export const Divide: any;
  export const GraduationCapIcon: any;
  export const Plus: any;
  export const Trash2: any;
  export const Calendar: any;
  export const Cake: any;
  export const Star: any;
  export const CalendarDays: any;
  export const CalendarRange: any;
  export const Mail: any;
  export const Github: any;
  export const Linkedin: any;
  export const Twitter: any;
  export const Send: any;
  export const Quote: any;
  export const History: any;
  export const MessageSquare: any;
  export const Loader2: any;
  export const Lock: any;
  export const Cookie: any;
  export const Database: any;
  export const User: any;
  export const Gavel: any;
  export const Ban: any;
  export const Globe: any;
  export const RefreshCw: any;
  export const Type: any;
  export const SpellCheck: any;
  export const Languages: any;
  export const Puzzle: any;
  export const MapPin: any;
  export const BarChart3: any;
  export const Filter: any;
  export const Building2: any;
  export const DollarSign: any;
  export const ExternalLink: any;
  export const Layout: any;
  export const Function: any;
  export const SquareRoot: any;
  export const Pi: any;
}

declare module '*.css' { const content: string; export default content; }
