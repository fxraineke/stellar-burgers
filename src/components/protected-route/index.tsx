type TProtectedRouteProps = {
  onlyUnAuth?: boolean;
  children: React.JSX.Element;
};

export const ProtectedRoute = ({
  children,
}: TProtectedRouteProps): React.JSX.Element => <>{children}</>;
