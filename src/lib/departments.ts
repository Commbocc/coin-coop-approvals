import { computed, reactive, ref } from "vue";
import api from "./api";

export const departments = reactive<{
  loading: boolean;
  data: Department[];
}>({
  loading: true,
  data: [],
});

export async function fetchDepartments() {
  departments.loading = true;
  try {
    const data = await api.get<{ entries: Department[] }>();

    departments.data = data.entries;
  } catch (error) {
    console.error(error);
  } finally {
    departments.loading = false;
  }
}

export const selectedDepartmentModel = ref<string | null>(null);

export const selectedDepartment = computed(() =>
  departments.data.find((x) => x.uid === selectedDepartmentModel.value),
);
