import { Video, Live } from "./CodeGenDailymotion";

type DailymotionStreamingContent = Video | Live | null;

interface IDailymotionPluginSettings {
  hideSensitiveContent: boolean;
  preferredCountryOptionIndex: number;
  avatarSizeOptionIndex: number;
  thumbnailResolutionOptionIndex: number;
  videosPerPageOptionIndex: number;
  playlistsPerPageOptionIndex: number;
}

interface IDailymotionSubtitle {
  data: Map<string, string, { urls: string[]; label: string }>;
  enable: boolean;
}

interface IPlatformSystemPlaylist {
  pluginId: string;
  httpClient: IHttp;
  query: string;
  operationName: string;
  rootObject: string;
  playlistName: string;
  usePlatformAuth: boolean;
  thumbnailResolutionIndex: number;
}

type AnonymousUserAuthorization = {
  anonymousUserAuthorizationToken?: string,
  anonymousUserAuthorizationTokenExpirationDate?: number,
  isValid: boolean
}

// Item of the REST Data API `/user/<name>/videos` list, requested with REST_VIDEO_FIELDS.
interface IRestVideo {
  id: string;
  title: string;
  duration: number;
  created_time: number;
  views_total: number;
  thumbnail_480_url: string;
  onair: boolean;
  aspect_ratio: number | null;
  'owner.id': string;
  'owner.username': string;
  'owner.screenname': string;
  'owner.avatar_120_url': string;
}

interface IRestVideoList {
  page: number;
  has_more: boolean;
  list: IRestVideo[];
}
