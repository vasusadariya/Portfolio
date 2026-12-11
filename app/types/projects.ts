interface ProjectUrl {
  text: string;
  url: string;
}

export interface Project {
  title: string;
  date: string;
  subtext: string;
  url?: string;
  urls?: ProjectUrl[];
  /** Tech used, shown as chips in the Quick View. */
  stack?: string[];
  /** Short badge such as "Track winner", shown in the Quick View. */
  badge?: string;
  /** Lowercase name and one line for the Quick View ("the quiet version"). */
  quiet?: {
    title: string;
    line: string;
  };
}
