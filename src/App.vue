<template>
  <h1>{{ message }}</h1>
  <h1>Welcome, {{ formData.name }}</h1>
  <form action="">
    <div>
      <span>Name:</span>
      <span>
        <!-- .lazy the trigger event becomes changeEvent. The event happens when the focus of the input is lost -->
        <input type="text" v-model="formData.name" />
      </span>
    </div>
    <div>
      <span>Gender:</span>
      <span>
        <input type="radio" id="male" value="M" v-model="formData.gender" />
        <label for="male">M</label>
        <input type="radio" id="female" value="F" v-model="formData.gender" />
        <label for="female">F</label>
      </span>
    </div>
    <div>
      <span>Age:</span>
      <span>
        <!-- v-model also has modifiers. One is .number which is the same as parseInt() -->
        <input type="text" id="age" v-model.number="formData.age" />
      </span>
    </div>
    <div>
      <span>Hobbies:</span>
      <input type="checkbox" value="basketball" v-model="formData.hobbies" />
      <label for="basketball">Basketball</label>
      <input type="checkbox" value="football" v-model="formData.hobbies" />
      <label for="football">Football</label>
      <input type="checkbox" value="js" v-model="formData.hobbies" />
      <label for="js">JavaScript</label>
    </div>
    <div>
      <span>Profession:</span>
      <select v-model="formData.profession">
        <option value="">Please select one</option>
        <option value="1">Software Engineer</option>
        <option value="2">Data Scientist</option>
        <option value="3">Product Manager</option>
        <option value="4">Professor</option>
      </select>
    </div>
    <div>
      <span>Description:</span>
      <!-- .trim removes whitespaces from the text like spaces -->
      <textarea
        v-model.trim="formData.desc"
        @keydown.enter="submitForm"
      ></textarea>
    </div>
    <div>
      <input type="reset" value="Reset" @click="resetForm" />
      <input type="submit" value="Submit" @click.prevent="submitForm" />
    </div>
  </form>
</template>

<script setup>
import { ref } from 'vue'
//vue automatically picks the correct way to update elements based on value type

//v-model is two-way data binding - binds data from template to script but also binds data from script to template
//Mustache notation is a one-way data bind
let message = ref('Hello, v-model!')

let formData = ref({
  name: "",
  gender: "",
  age: "",
  hobbies: [],
  profession: "",
  desc: ""
})

function resetForm() {
  formData.value = {
    name: "",
    gender: "",
    age: "",
    hobbies: [],
    profession: "",
    desc: ""
  }
}

function submitForm() {
  console.log(JSON.stringify(formData.value))
}
</script>

<style scoped>
form {
  padding: 20px;
}

form div {
  height: 40px;
  line-height: 40px;
}

form div span {
  display: inline-block;
  width: 100px;
}
</style>