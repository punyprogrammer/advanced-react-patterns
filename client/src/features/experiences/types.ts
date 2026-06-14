import { Experience, User } from "@advanced-react/server/database/schema";

type ExperienceWithUser = Experience & {
    user:User
}
type ExperienceWithComments = ExperienceWithUser & {
    commentsCount:number
}
export type ExperienceForList = ExperienceWithComments;