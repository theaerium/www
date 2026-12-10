
import { TranslatedText } from "@/lib/i18n/translated-text";

export default function MyLink() {
    return (
      <a href="https://www.google.com"><TranslatedText>{"Google"}</TranslatedText></a>
    )
  }