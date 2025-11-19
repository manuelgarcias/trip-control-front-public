import { useNotification } from "@kyvg/vue3-notification";
import type { INotification } from "@/types/generic";

const { notify }  = useNotification()

export const useNotify = () => {

  const showNotification = (data: Array<INotification>): void => {
    data.forEach(element => {
      const { title, text, type } = element;
      notify({
          title,
          text,
          type
      });
    });
  };

  return {
    showNotification
  };
};
