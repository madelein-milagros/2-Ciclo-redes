
export interface OfficialCourse {
  name: string;
  url: string;
}

export interface RoadmapStep {
  id: number;
  title: string;
  officialCourses: OfficialCourse[];
  description: string;
  certification: string;
}

export interface Checkpoint {
  title: string;
  task: string;
}
