export function useText(initial: string): {
  text: Ref<string>;
  changeText: (newText: string) => void;
} {
  const text = ref(initial);

  const changeText = (newText: string) => {
    text.value = newText;
  };

  return { text, changeText };
}
