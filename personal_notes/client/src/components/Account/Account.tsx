import { useQuery } from "@tanstack/react-query";
import { fetchMe } from "../../api/User";
import { Loader } from "../Loader";
import { AuthForm } from "../AuthForm";
import { UserView } from '../UserView'
import { LogoutButton } from '../LogoutButton'
import { Layout } from '../Layout'
import { NoteForm } from '../NoteForm'
import { NotesListView } from '../NotesListView'

import './Account.css';

export const Account = () => {
  const meQuery = useQuery({
    queryFn: () => fetchMe(),
    queryKey: ['users', 'me'],
    retry: false
  })

  switch (meQuery.status) {
    case 'pending':
      return (
        <div className="wrapper">
          <Loader />
        </div>
      )

    case 'error':
      return <AuthForm />;

    case 'success':
      return (
        <>
          <UserView username={meQuery.data.username} />
          <LogoutButton />
          <Layout>
            <NoteForm />
            <NotesListView />
          </Layout>
        </>
      );
  }

}