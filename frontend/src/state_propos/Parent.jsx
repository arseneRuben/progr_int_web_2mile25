function Parent() {
  const [value, setValue] = useState(0);

  return <Compteur count={value} increment={() => setValue(value + 1)} />;
}
