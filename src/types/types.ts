export interface MessageContext {
  message_id?: string;
}

export interface BaseSendMessage {
  messaging_product: "whatsapp";
  to: string;
  recipient_type?: "individual";
  context?: MessageContext;
}

export interface TextObject {
  body: string;
  preview_url?: boolean;
}

interface MediaById {
  id: string;
  link?: never;
}
interface MediaByLink {
  link: string;
  id?: never;
}
type MediaLocator = MediaById | MediaByLink;

export type ImageObject = MediaLocator & { caption?: string };
export type VideoObject = MediaLocator & { caption?: string };
export type DocumentObject = MediaLocator & {
  caption?: string;
  filename?: string;
};
export type AudioObject = MediaLocator;
export type StickerObject = MediaLocator;

export interface LocationObject {
  latitude: number;
  longitude: number;
  name?: string;
  address?: string;
  url?: string;
}

export interface ContactName {
  formatted_name: string;
  first_name?: string;
  last_name?: string;
  middle_name?: string;
  suffix?: string;
  prefix?: string;
}

export interface ContactPhone {
  type?: "CELL" | "MAIN" | "IPHONE" | (string & {});
  wa_id?: string;
  phone?: string;
}

export interface ContactEmail {
  type?: "WORK" | "HOME" | (string & {});
  email?: string;
}

export interface ContactAddress {
  type?: "WORK" | "HOME" | (string & {});
  street?: string;
  city?: string;
  state?: string;
  zip?: string;
  country?: string;
  country_code?: string;
}

export interface ContactOrg {
  company?: string;
  department?: string;
  title?: string;
}

export interface ContactUrl {
  type?: "WORK" | "HOME" | (string & {});
  url?: string;
}

export interface ContactObject {
  name: ContactName;
  phones?: ContactPhone[];
  emails?: ContactEmail[];
  urls?: ContactUrl[];
  addresses?: ContactAddress[];
  org?: ContactOrg;
  birthday?: string;
}

export interface TemplateComponentParameter {
  type:
    | "text"
    | "currency"
    | "date_time"
    | "image"
    | "video"
    | "document"
    | (string & {});
  text?: string;
  currency?: {
    fallback_value: string;
    code: string;
    amount_1000: number;
  };
  date_time?: {
    fallback_value: string;
  };
  image?: MediaLocator;
  video?: MediaLocator;
  document?: MediaLocator & { filename?: string };
}

export interface TemplateComponent {
  type: "header" | "body" | "footer" | "button";
  sub_type?: "quick_reply" | "url" | (string & {});
  index?: string;
  parameters?: TemplateComponentParameter[];
}

export interface TemplateLanguage {
  code: string;
  policy?: "deterministic" | "fallback" | (string & {});
}

export interface TemplateObject {
  name: string;
  language: TemplateLanguage;
  components?: TemplateComponent[];
}

export interface InteractiveHeader {
  type: "text" | "image" | "video" | "document";
  text?: string;
  image?: MediaLocator;
  video?: MediaLocator;
  document?: MediaLocator & { filename?: string };
}

export interface InteractiveBody {
  text: string;
}
export interface InteractiveFooter {
  text: string;
}

export interface InteractiveButtonReply {
  id: string;
  title: string;
}

export interface InteractiveButtonAction {
  buttons: { type: "reply"; reply: InteractiveButtonReply }[];
}

export interface InteractiveButton {
  type: "button";
  header?: InteractiveHeader;
  body: InteractiveBody;
  footer?: InteractiveFooter;
  action: InteractiveButtonAction;
}

export interface InteractiveRow {
  id: string;
  title: string;
  description?: string;
}

export interface InteractiveSection {
  title?: string;
  rows: InteractiveRow[];
}

export interface InteractiveListAction {
  button: string;
  sections: InteractiveSection[];
}

export interface InteractiveList {
  type: "list";
  header?: InteractiveHeader;
  body: InteractiveBody;
  footer?: InteractiveFooter;
  action: InteractiveListAction;
}

export interface InteractiveProductAction {
  catalog_id: string;
  product_retailer_id: string;
}

export interface InteractiveProduct {
  type: "product";
  header?: InteractiveHeader;
  body?: InteractiveBody;
  footer?: InteractiveFooter;
  action: InteractiveProductAction;
}

export interface InteractiveProductSection {
  title?: string;
  product_items: { product_retailer_id: string }[];
}

export interface InteractiveProductListAction {
  catalog_id: string;
  sections: InteractiveProductSection[];
}

export interface InteractiveProductList {
  type: "product_list";
  header?: InteractiveHeader;
  body: InteractiveBody;
  footer?: InteractiveFooter;
  action: InteractiveProductListAction;
}

export interface InteractiveLocationRequestMessage {
  type: "location_request_message";
  body: { text: string };
  action: { name: "send_location" };
}

export type InteractiveObject =
  | InteractiveButton
  | InteractiveList
  | InteractiveProduct
  | InteractiveProductList
  | InteractiveLocationRequestMessage;

export interface ReactionObject {
  message_id: string;
  emoji: string;
}

export type SendMessage =
  | (BaseSendMessage & { type: "text"; text: TextObject })
  | (BaseSendMessage & { type: "image"; image: ImageObject })
  | (BaseSendMessage & { type: "audio"; audio: AudioObject })
  | (BaseSendMessage & { type: "video"; video: VideoObject })
  | (BaseSendMessage & { type: "document"; document: DocumentObject })
  | (BaseSendMessage & { type: "sticker"; sticker: StickerObject })
  | (BaseSendMessage & { type: "location"; location: LocationObject })
  | (BaseSendMessage & { type: "contacts"; contacts: ContactObject[] })
  | (BaseSendMessage & { type: "template"; template: TemplateObject })
  | (BaseSendMessage & { type: "interactive"; interactive: InteractiveObject })
  | (BaseSendMessage & { type: "reaction"; reaction: ReactionObject });

export type AnyMediaType =
  | { type: "image"; image: ImageObject }
  | { type: "video"; video: VideoObject }
  | { type: "document"; document: DocumentObject }
  | { type: "audio"; audio: AudioObject }
  | { type: "sticker"; sticker: StickerObject };

export interface SendMessageContact {
  input: string;
  wa_id: string;
}

export interface SendMessageSuccess {
  messages: { id: string }[];
  contacts?: SendMessageContact[];
}

export interface SendMessageError {
  error: {
    message: string;
    type: string;
    code: number;
    error_subcode?: number;
    fbtrace_id?: string;
    error_user_title?: string;
    error_user_msg?: string;
    is_transient?: boolean;
    error_data?: Record<string, any>;
  };
}

export type SendMessageResponse = SendMessageSuccess | SendMessageError;
