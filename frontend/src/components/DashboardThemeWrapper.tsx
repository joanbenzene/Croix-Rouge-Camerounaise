import { ThemeProvider } from '../contexts/ThemeContext';

interface DashboardThemeWrapperProps {
  children: React.ReactNode;
}

const DashboardThemeWrapper = ({ children }: DashboardThemeWrapperProps) => {
  return <ThemeProvider>{children}</ThemeProvider>;
};

export default DashboardThemeWrapper;
