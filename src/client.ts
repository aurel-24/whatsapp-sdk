import {
  AudioObject,
  ContactObject,
  DocumentObject,
  ImageObject,
  InteractiveButton,
  InteractiveList,
  InteractiveLocationRequestMessage,
  InteractiveObject,
  InteractiveProduct,
  InteractiveProductList,
  LocationObject,
  MessageContext,
  ReactionObject,
  SendMessageResponse,
  StickerObject,
  TemplateObject,
  TextObject,
  VideoObject,
} from "./types/types";

type SendableMap = {
  text: TextObject;
  image: ImageObject;
  audio: AudioObject;
  video: VideoObject;
  document: DocumentObject;
  sticker: StickerObject;
  location: LocationObject;
  contacts: ContactObject[];
  template: TemplateObject;
  interactive: InteractiveObject;
  reaction: ReactionObject;
};
type SendableKind = keyof SendableMap;

export class WhatsAppClient {
  private token: string;
  private phoneNumberId: string;
  private baseUrl: string;
  public messages: MessagesResource;

  constructor(token: string, phoneNumberId: string) {
    this.token = token;
    this.phoneNumberId = phoneNumberId;
    this.baseUrl = `https://graph.facebook.com/v23.0`;
    this.messages = new MessagesResource(
      this.request.bind(this),
      this.phoneNumberId
    );
  }

  async request<T>(
    method: "GET" | "POST",
    path: string,
    body?: unknown
  ): Promise<T> {
    const res = await fetch(`${this.baseUrl}/${path}`, {
      method,
      body: body ? JSON.stringify(body) : undefined,
      headers: {
        Authorization: `Bearer ${this.token}`,
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      throw new Error(
        `HTTP error! status: ${res.status}, ${JSON.stringify(error)}`
      );
    }

    return (await res.json()) as T;
  }
}

class MessagesResource {
  constructor(
    private request: <T>(
      method: "GET" | "POST",
      path: string,
      body?: unknown
    ) => Promise<T>,
    private phoneNumberId: string
  ) {}

  private sendType<K extends SendableKind>(
    to: string,
    type: K,
    payload: SendableMap[K],
    context?: MessageContext
  ) {
    return this.request<SendMessageResponse>(
      "POST",
      `/${this.phoneNumberId}/messages`,
      {
        messaging_product: "whatsapp",
        to,
        ...(context ? { context } : {}),
        type,
        [type]: payload as any,
      }
    );
  }
  private sendInteractive(
    to: string,
    payload:
      | InteractiveButton
      | InteractiveList
      | InteractiveProduct
      | InteractiveProductList
      | InteractiveLocationRequestMessage,
    context?: MessageContext
  ) {
    return this.sendType(to, "interactive", payload, context);
  }

  interactiveButton(
    to: string,
    props: InteractiveButton,
    context?: MessageContext
  ) {
    return this.sendInteractive(to, props, context);
  }

  interactiveList(
    to: string,
    props: InteractiveList,
    context?: MessageContext
  ) {
    return this.sendInteractive(to, props, context);
  }

  interactiveProduct(
    to: string,
    props: InteractiveProduct,
    context?: MessageContext
  ) {
    return this.sendInteractive(to, props, context);
  }

  interactiveProductList(
    to: string,
    props: InteractiveProductList,
    context?: MessageContext
  ) {
    return this.sendInteractive(to, props, context);
  }

  interactiveLocationRequest(
    to: string,
    props: InteractiveLocationRequestMessage,
    context?: MessageContext
  ) {
    return this.sendInteractive(to, props, context);
  }

  text(to: string, props: TextObject, context?: MessageContext) {
    return this.sendType(to, "text", props, context);
  }
  image(to: string, props: ImageObject, context?: MessageContext) {
    return this.sendType(to, "image", props, context);
  }
  audio(to: string, props: AudioObject, context?: MessageContext) {
    return this.sendType(to, "audio", props, context);
  }
  video(to: string, props: VideoObject, context?: MessageContext) {
    return this.sendType(to, "video", props, context);
  }
  document(to: string, props: DocumentObject, context?: MessageContext) {
    return this.sendType(to, "document", props, context);
  }
  sticker(to: string, props: StickerObject, context?: MessageContext) {
    return this.sendType(to, "sticker", props, context);
  }
  location(to: string, props: LocationObject, context?: MessageContext) {
    return this.sendType(to, "location", props, context);
  }
  contacts(to: string, props: ContactObject[], context?: MessageContext) {
    return this.sendType(to, "contacts", props, context);
  }
  template(to: string, props: TemplateObject, context?: MessageContext) {
    return this.sendType(to, "template", props, context);
  }
  reaction(to: string, props: ReactionObject, context?: MessageContext) {
    return this.sendType(to, "reaction", props, context);
  }

  reply<K extends SendableKind>(
    to: string,
    quotedMessageId: string,
    type: K,
    props: SendableMap[K]
  ) {
    return this.sendType(to, type, props, { message_id: quotedMessageId });
  }
}
