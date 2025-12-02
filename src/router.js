import { createRouter, createWebHistory } from "vue-router";
import TutorialsList from "./views/TutorialsList.vue";
import EditTutorial from "./views/EditTutorial.vue";
import AddTutorial from "./views/AddTutorial.vue";
import ViewTutorial from "./views/ViewTutorial.vue";
import AddLesson from "./views/AddLesson.vue";
import EditLesson from "./views/EditLesson.vue";
import NarutoWorldList from "./views/NarutoWorldList.vue";
import ViewCharacter from "./views/ViewCharacter.vue";
import CreateCharacter from "./views/CreateCharacter.vue";
import EditCharacter from "./views/EditCharacter.vue";
import AddClan from "./views/AddClan.vue";
import EditClan from "./views/EditClan.vue";
import AddVillage from "./views/AddVillage.vue";
import EditVillage from "./views/EditVillage.vue";
import AddSummon from "./views/AddSummon.vue";
import EditSummon from "./views/EditSummon.vue";
import AddTeam from "./views/AddTeam.vue";
import EditTeam from "./views/EditTeam.vue";
import MissionList from "./views/MissionList.vue";
import AddMission from "./views/AddMission.vue";
import EditMission from "./views/EditMission.vue";
import CommissionedMission from "./views/CommissionedMission.vue";
import JinchurikiInfo from "./views/JinchurikiInfo.vue";
import AddJinchuriki from "./views/AddJinchuriki.vue";
import EditJinchuriki from "./views/EditJinchuriki.vue";
import AddTailedBeast from "./views/AddTailedBeast.vue";
import EditTailedBeast from "./views/EditTailedBeast.vue";
import ChakraList from "./views/ChakraList.vue";
import AddChakraNature from "./views/AddChakraNature.vue";
import EditChakraNature from "./views/EditChakraNature.vue";
import AddJutsu from "./views/AddJutsu.vue";
import EditJutsu from "./views/EditJutsu.vue";
import ViewJutsu from "./views/ViewJutsu.vue";
import AkatsukiList from "./views/AkatsukiList.vue";
import AddAkatsuki from "./views/AddAkatsuki.vue";
import EditAkatsuki from "./views/EditAkatsuki.vue";
import AddAkatsukiMember from "./views/AddAkatsukiMember.vue";
import EditAkatsukiMember from "./views/EditAkatsukiMember.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [

    {
      path: "/",
      name: "tutorials",
      component: TutorialsList,
    },
    {
      path: "/edit/:id",
      name: "edit",
      component: EditTutorial,
      props: true,
    },
    {
      path: "/add",
      name: "add",
      component: AddTutorial,
    },
    {
      path: "/view/:id",
      name: "view",
      component: ViewTutorial,
      props: true,
    },
    {
      path: "/addLesson/:tutorialId",
      name: "addLesson",
      component: AddLesson,
      props: true,
    },
    {
      path: "/editLesson/:tutorialId/:lessonId",
      name: "editLesson",
      component: EditLesson,
      props: true,
    },
    {
      path: "/viewCharacter",
      name: "viewCharacter",
      component: ViewCharacter,
      props: true,
    },
    {
      path: "/createCharacter",
      name: "createCharacter",
      component: CreateCharacter,
      props: true,
    },
    {
      path: "/editCharacter/:id",
      name: "editCharacter",
      component: EditCharacter,
      props: true,
    },
    {
      path: "/narutoWorld",
      name: "narutoWorld",
      component: NarutoWorldList,
      props: true,
    },
    {
      path: "/addClan",
      name: "addClan",
      component: AddClan,
      props: true,
    },
    {
      path: "/editClan/:id",
      name: "editClan",
      component: EditClan,
      props: true,
    },{
      path: "/addVillage",
      name: "addVillage",
      component: AddVillage,
      props: true,
    },{
      path: "/editVillage/:id",
      name: "editVillage",
      component: EditVillage,
      props: true,
    },{
      path: "/addSummon",
      name: "addSummon",
      component: AddSummon,
      props: true,
    },{
      path: "/editSummon/:id",
      name: "editSummon",
      component: EditSummon,
      props: true,
    },{
      path: "/addTeam",
      name: "addTeam",
      component: AddTeam,
      props: true,
    },{
      path: "/editTeam/:id",
      name: "editTeam",
      component: EditTeam,
      props: true,
    },
      {
      path: "/missionList",
      name: "missionList",
      component: MissionList,
      props: true,
    },{
      path: "/addMission",
      name: "addMission",
      component: AddMission,
      props: true,
    },{
      path: "/editMission/:id",
      name: "editMission",
      component: EditMission,
      props: true,
    },{
      path: "/commissionedMission/:id",
      name: "commissionedMission",
      component: CommissionedMission,
      props: true,
    },{
      path: "/jinchurikiInfo",
      name: "jinchurikiInfo",
      component: JinchurikiInfo,
      props: true,
    },{
      path: "/addJinchuriki",
      name: "addJinchuriki",
      component: AddJinchuriki,
      props: true,
    },{
      path: "/editJinchuriki/:id",
      name: "editJinchuriki",
      component: EditJinchuriki,
      props: true,
    },{
      path: "/addTailedBeast",
      name: "addTailedBeast",
      component: AddTailedBeast,
      props: true,
    },{
      path: "/editTailedBeast/:id",
      name: "editTailedBeast",
      component: EditTailedBeast,
      props: true,
    },{
      path: "/chakraList",
      name: "chakraList",
      component: ChakraList,
      props: true,
    },{
      path: "/addChakraNature",
      name: "addChakraNature",
      component: AddChakraNature,
      props: true,
    },{
      path: "/editChakraNature/:id",
      name: "editChakraNature",
      component: EditChakraNature,
      props: true,
    },{
      path: "/addJutsu",
      name: "addJutsu",
      component: AddJutsu,
      props: true,
    },{
      path: "/editJutsu/:id",
      name: "editJutsu",
      component: EditJutsu,
      props: true,
    },{
      path: "/jutsus/:id",
      name: "viewJutsu",
      component: ViewJutsu,
      props: true,
    },{
      path: "/akatsukiList",
      name: "akatsukiList",
      component: AkatsukiList,
      props: true,
    },{
      path: "/addAkatsuki",
      name: "addAkatsuki",
      component: AddAkatsuki,
      props: true,
    },{
      path: "/editAkatsuki/:id",
      name: "editAkatsuki",
      component: EditAkatsuki,
      props: true,
    },{
      path: "/addAkatsukiMember",
      name: "addAkatsukiMember",
      component: AddAkatsukiMember,
      props: true,
    },{
      path: "/editAkatsukiMember/:id",
      name: "editAkatsukiMember",
      component: EditAkatsukiMember,
      props: true,
    }

  ],
});

export default router;
