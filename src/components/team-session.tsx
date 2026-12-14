import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import {useQueryClient} from '@tanstack/react-query';
import {useRouter} from '@tanstack/react-router';
import type {User} from '@supabase/supabase-js';
import {supabase} from '@/integrations/supabase/client';
const TeamContext=createContext<{user:User|null;ready:boolean}>({user:null,ready:false});
export function TeamSession({children}:{children:ReactNode}){const [state,setState]=useState<{user:User|null;ready:boolean}>({user:null,ready:false});const router=useRouter();const queries=useQueryClient();useEffect(()=>{let active=true;supabase.auth.getUser().then(({data})=>{if(active)setState({user:data.user,ready:true});});const {data:{subscription}}=supabase.auth.onAuthStateChange((event,session)=>{if(!['SIGNED_IN','SIGNED_OUT','USER_UPDATED','PASSWORD_RECOVERY'].includes(event))return;setState({user:session?.user??null,ready:true});router.invalidate();if(event!=='SIGNED_OUT')queries.invalidateQueries();});return()=>{active=false;subscription.unsubscribe();};},[router,queries]);return <TeamContext.Provider value={state}>{children}</TeamContext.Provider>;}
export const useTeamSession=()=>useContext(TeamContext);
